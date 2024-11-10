// budgets.js - Routes for managing budgets

import express from 'express';
import { createBudget, getBudgetsByBook, updateBudget, deleteBudget } from '../controllers/budgetController.js';
import isAuthenticated from '../middlewares/isAuthenticated.js';

const router = express.Router();

router.post('/', isAuthenticated, createBudget);

router.get('/', isAuthenticated, getBudgetsByBook);

router.put('/:id', isAuthenticated, updateBudget);

router.delete('/:id', isAuthenticated, deleteBudget);

export default router;