import { createServer } from 'http';
import express from 'express';
import session from 'express-session';
import dotenv from 'dotenv';
import cors from 'cors';

import passportConfig from "./configs/passport.mjs";

import authRoutes from './routes/auth.mjs';
import transactionRoutes from './routes/transaction.mjs';
import bookRoutes from './routes/books.mjs';
import budgetRoutes from './routes/budgets.mjs';
import ocrRoutes from './routes/ocr.mjs';

import cron from 'node-cron';
import { refreshBudgetingsAmount } from './controllers/budgetingController.mjs';

dotenv.config();

const corsOptions = {
  origin: process.env.FRONTEND_URL,
  credentials: true,
};

const app = express();
app.use(express.urlencoded({ extended: false }));
app.use(express.json());
app.use(cors(corsOptions));

app.use(session({
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: true, 
  cookie: {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
  },
}));

app.use(function (req, res, next) {
  res.header("Access-Control-Allow-Origin", "http://localhost:3000");
  res.header("Access-Control-Allow-Headers", "Content-Type");
  res.header("Access-Control-Allow-Methods", "GET, POST, PATCH, DELETE, OPTIONS");
  next();
});
app.use(passportConfig.initialize());
app.use(passportConfig.session());

app.use('/auth', authRoutes);
app.use('/api/transactions', transactionRoutes);
app.use('/api/books', bookRoutes);
app.use('/api/budgetings', budgetRoutes);
app.use('/api/ocr', ocrRoutes);

cron.schedule('0 0 * * *', async () => {
  console.log("Checking Budgetings that needed to be refreshed");
  const result = await refreshBudgetingsAmount();
  if (result) console.log(result.message, "- counterRefresh:", result.counterRefresh);
});

const PORT = process.env.PORT || 5000;

if (process.env.NODE_ENV !== "test") {
  createServer(app).listen(PORT, function (err) {
    if (err) console.log(err);
    else console.log("HTTP server on http://localhost:%s", PORT);
  });
}

export { app };
