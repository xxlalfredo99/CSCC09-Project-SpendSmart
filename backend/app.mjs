import { createServer } from "http";
import express from "express";
import session from "express-session";
import dotenv from "dotenv";
import cors from "cors";


import authRoutes from "./routes/auth.mjs";
import transactionRoutes from "./routes/transaction.mjs";
import bookRoutes from "./routes/books.mjs";
import budgetRoutes from "./routes/budgets.mjs";
import passportConfig from "./configs/passport.mjs";

dotenv.config();

const corsOptions = {
  origin: process.env.FRONTEND_URL,
  credentials: true,
};

const app = express();
app.use(express.urlencoded({ extended: false }));
app.use(express.json());
app.use(cors(corsOptions));

app.use(
  session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: true,
    cookie: {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
    },
  }),
);
app.use(passportConfig.initialize());
app.use(passportConfig.session());

app.use("/auth", authRoutes);
app.use("/api/transactions", transactionRoutes);
app.use('/api/books', bookRoutes);
app.use('/api/budgetings', budgetRoutes);

const PORT = process.env.PORT || 5000;

if (process.env.NODE_ENV !== "test") {
  createServer(app).listen(PORT, function (err) {
    if (err) console.log(err);
    else console.log("HTTP server on http://localhost:%s", PORT);
  });
}

export { app };