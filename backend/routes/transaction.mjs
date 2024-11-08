import express from "express";
import {
  createTransaction,
  getTransactions,
  deleteTransaction,
} from "../controllers/transactionController.mjs";
import isAuthenticated from "../middlewares/isAuthenticated.mjs";

const router = express.Router();

router.post("/", isAuthenticated, createTransaction);
router.get("/", isAuthenticated, getTransactions);
router.delete("/:transactionId", isAuthenticated, deleteTransaction);

export default router;
