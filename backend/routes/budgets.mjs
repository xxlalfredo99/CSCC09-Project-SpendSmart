import express from 'express';
import { createBudgeting, getBudgets, getBudget, getGoals, getGoal, updateBudgetingsAmount, deleteBudgeting } from '../controllers/budgetingController.mjs';
import isAuthenticated from '../middlewares/isAuthenticated.mjs';

const router = express.Router();

router.post('/', isAuthenticated, createBudgeting);
router.get('/budgets', isAuthenticated, getBudgets);
router.get('/budgets/one', isAuthenticated, getBudget);
router.get('/goals', isAuthenticated, getGoals);
router.get('/goals/one', isAuthenticated, getGoal);
router.patch('/update', isAuthenticated, updateBudgetingsAmount);
router.delete('/:budgetingId', isAuthenticated, deleteBudgeting);

export default router;