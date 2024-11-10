// routes/transaction.mjs
import express from 'express';
import { createTransaction, getTransactions, deleteTransaction, getBooks } from '../controllers/transactionController.mjs';
import isAuthenticated from '../middlewares/isAuthenticated.mjs';

const router = express.Router();

router.post('/', isAuthenticated, createTransaction);
router.get('/', isAuthenticated, getTransactions);
router.delete('/:transactionId', isAuthenticated, deleteTransaction);
router.get('/books', isAuthenticated, getBooks);

export default router;