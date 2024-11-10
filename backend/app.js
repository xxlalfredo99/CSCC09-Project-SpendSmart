import express from 'express';
import session from 'express-session';
import dotenv from 'dotenv';
import mongoose from './db.js';
import transactionRoutes from './routes/transaction.js';
import bookRoutes from './routes/books.js';
import budgetRoutes from './routes/budgets.js';
import ocrRoutes from './routes/ocr.js';
import cors from 'cors'; 

dotenv.config();

const app = express();

app.use(cors({
  origin: 'http://localhost:3000', 
  credentials: true, 
}));


app.use(express.urlencoded({ extended: false }));
app.use(express.json());
app.use(
  session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: true,
    cookie: {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'dev',
      sameSite: 'strict',
    },
  })
);

app.use((req, res, next) => {
  req.user = {
    id: '12345',
    email: 'testuser@example.com',
    name: 'Test User',
  };
  next();
});

app.use('/api/transactions', transactionRoutes);
app.use('/api/books', bookRoutes);
app.use('/api/budgets', budgetRoutes);
app.use('/api/ocr', ocrRoutes);

const PORT = process.env.PORT || 5001;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

export default app;
