import Budgeting from '../models/Budgeting.js';

export const createBudget = async (req, res) => {
  try {
    const { budgetId, budgetType, goalAmount, savingGoal, relatedBookId, refreshTime } = req.body;
    if (!budgetId || !budgetType || !relatedBookId) {
      return res.status(400).json({ message: 'Required fields are missing.' });
    }

    const newBudget = new Budgeting({
      budgetId,
      budgetType,
      goalAmount,
      savingGoal,
      relatedBookId,
      refreshTime,
    });
    await newBudget.save();
    res.status(201).json(newBudget);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getBudgetsByBook = async (req, res) => {
  try {
    const { bookId } = req.query;
    const budgets = await Budgeting.find({ relatedBookId: bookId });
    res.status(200).json(budgets);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateBudget = async (req, res) => {
  try {
    const { budgetId } = req.params;
    const updates = req.body;
    const updatedBudget = await Budgeting.findByIdAndUpdate(budgetId, updates, { new: true });
    if (!updatedBudget) {
      return res.status(404).json({ message: 'Budget not found' });
    }
    res.status(200).json(updatedBudget);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteBudget = async (req, res) => {
  try {
    const { budgetId } = req.params;
    const budget = await Budgeting.findByIdAndDelete(budgetId);
    if (!budget) {
      return res.status(404).json({ message: 'Budget not found' });
    }
    res.status(200).json({ message: 'Budget deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
