import { createServer } from 'http';
import express from 'express';
import session from 'express-session';
import dotenv from 'dotenv';
import cors from 'cors';
import mongoose from './configs/db.mjs'; 
import passport from './configs/passport.mjs'; 

import authRoutes from './routes/auth.mjs';
import transactionRoutes from './routes/transaction.mjs';
import bookRoutes from './routes/books.mjs';
import budgetRoutes from './routes/budgets.mjs';
import ocrRoutes from './routes/ocr.mjs';

dotenv.config();

const app = express();

app.use(cors({
  origin: 'http://localhost:3000',
  credentials: true
}));

app.use(express.urlencoded({ extended: false }));
app.use(express.json());

app.use(session({
  secret: process.env.SESSION_SECRET || 'your_session_secret',
  resave: false,
  saveUninitialized: false, 
  cookie: {
    httpOnly: true, 
    secure: process.env.NODE_ENV === 'production', 
    sameSite: 'strict', 
    maxAge: 1000 * 60 * 60 * 24, 
  },
}));

app.use(passport.initialize());
app.use(passport.session());

app.use('/auth', authRoutes);
app.use('/api/transactions', transactionRoutes);
app.use('/api/books', bookRoutes);
app.use('/api/budgets', budgetRoutes);
app.use('/api/ocr', ocrRoutes);

app.use((err, req, res, next) => {
  console.error('Unhandled Error:', err);
  res.status(500).json({ message: 'Internal Server Error' });
});

const PORT = process.env.PORT || 4000;

if (process.env.NODE_ENV !== 'test') {
  createServer(app).listen(PORT, (err) => {
    if (err) {
      console.error('Server failed to start:', err);
    } else {
      console.log(`Server is running on http://localhost:${PORT}`);
    }
  });
}

export { app };
