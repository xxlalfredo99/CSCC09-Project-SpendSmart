import express from 'express';
import { createTransaction, getTransactions, deleteTransaction } from '../controllers/transactionController.js';
import isAuthenticated from '../middlewares/isAuthenticated.js';


const router = express.Router();

router.post('/', isAuthenticated, createTransaction);

router.get('/', isAuthenticated, getTransactions);

router.delete('/:transactionId', isAuthenticated, deleteTransaction);

export default router;
