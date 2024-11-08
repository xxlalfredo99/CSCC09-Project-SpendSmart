import express from 'express';
import session from 'express-session';
import dotenv from 'dotenv';
import mongoose from './config/db.mjs';
import authRoutes from './routes/auth.mjs';
import transactionRoutes from './routes/transaction.mjs';
import bookRoutes from './routes/books.mjs';
import budgetRoutes from './routes/budgets.mjs';
import passportConfig from './config/passport.mjs';

dotenv.config();

const app = express();

app.use(express.urlencoded({ extended: false }));
app.use(express.json());
app.use(
  session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: true,
    cookie: {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
    },
  })
);
app.use(passportConfig.initialize());
app.use(passportConfig.session());

app.use('/auth', authRoutes);
app.use('/api/transactions', transactionRoutes);
// app.use('/api/books', bookRoutes);
// app.use('/api/budgets', budgetRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

export default app;
