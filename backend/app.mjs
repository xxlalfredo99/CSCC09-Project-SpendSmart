// app.mjs

import { createServer } from 'http';
import express from 'express';
import session from 'express-session';
import dotenv from 'dotenv';
import cors from 'cors';
import mongoose from './configs/db.mjs';
import passportConfig from './configs/passport.mjs';

// Route imports
import authRoutes from './routes/auth.mjs';
import transactionRoutes from './routes/transaction.mjs';
import bookRoutes from './routes/books.mjs';
import budgetRoutes from './routes/budgets.mjs';
import ocrRoutes from './routes/ocr.mjs';

dotenv.config();

const app = express();

app.use(cors({
  origin: 'http://localhost:3000',
  credentials: true,
}));

app.use(express.urlencoded({ extended: false }));
app.use(express.json());
app.use(session({
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: true,
  cookie: {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
  },
}));

app.use(passportConfig.initialize());
app.use(passportConfig.session());

// Routes
app.use('/auth', authRoutes);
app.use('/api/transactions', transactionRoutes);
app.use('/api/books', bookRoutes);
app.use('/api/budgets', budgetRoutes);
app.use('/api/ocr', ocrRoutes);

const PORT = process.env.PORT || 5000;

if (process.env.NODE_ENV !== 'test') {
  createServer(app).listen(PORT, (err) => {
    if (err) console.log(err);
    else console.log(`Server is running on http://localhost:${PORT}`);
  });
}

export { app };