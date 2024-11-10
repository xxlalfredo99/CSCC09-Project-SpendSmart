import Budgeting from '../models/Budgeting.mjs';
import Book from '../models/Book.mjs';

export const createBudgeting = async (req, res) => {
  try {
    if (!("budgetingType" in req.body))
      return res.status(400).end("budgeting type is missing");
    if (!("goalAmount" in req.body))
      return res.status(400).end("limit of budget / target of goal is missing");
    if (!("refreshTime" in req.body))
      return res.status(400).end("type for refresh time is missing");
    let budgetingType = req.body.budgetingType;
    let goalAmount = req.body.goalAmount;
    let refreshTime = req.body.refreshTime;

    if (!("relatedBookId" in req.body))
      return res.status(400).end("relatedBookId is missing");
    if (!("userId" in req.body))
      return res.status(400).end("userId is missing");
    const relatedBookId = req.body.relatedBookId;
    const userId = req.body.userId;
    const book = await Book.findById(relatedBookId);
    if (!book) {
      return res.status(404).json({ message: 'Book not found' });
    }
    if (book.ownerId != userId){
      return res.status(403).end("forbidden");
    }
    
    const newBudgeting = new Budgeting({
      budgetingType: budgetingType,
      goalAmount: goalAmount,
      refreshTime: refreshTime,
      relatedBookId: relatedBookId,
    });
    await newBudgeting.save();
    res.status(201).json({ newBudgeting });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getBudgets = async (req, res) => {
  try {
    if (!("relatedBookId" in req.body))
      return res.status(400).end("relatedBookId is missing");
    const relatedBookId = req.body.relatedBookId;
    const book = await Book.findById(relatedBookId);
    if (!book) {
      return res.status(404).json({ message: 'Book not found' });
    }

    const budgets = await Budgeting.find({ relatedBookId: relatedBookId, budgetingType: "Budget" }).sort({ dateCreated: 1 });
    res.status(202).json({ budgets });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getBudget = async (req, res) => {
  try {
    if (!("relatedBookId" in req.body))
      return res.status(400).end("relatedBookId is missing");
    const relatedBookId = req.body.relatedBookId;
    const book = await Book.findById(relatedBookId);
    if (!book) {
      return res.status(201).status(404).json({ message: 'Book not found' });
    }
    
    const budget = await Budgeting.findOne({ relatedBookId: relatedBookId, budgetingType: "Budget" }).sort({ dateCreated: 1 });
    res.status(201).json({ budget });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getGoals = async (req, res) => {
  try {
    if (!("relatedBookId" in req.body))
      return res.status(400).end("relatedBookId is missing");
    const relatedBookId = req.body.relatedBookId;
    const book = await Book.findById(relatedBookId);
    if (!book) {
      return res.status(404).json({ message: 'Book not found' });
    }

    const goals = await Budgeting.find({ relatedBookId: relatedBookId, budgetingType: "Goal" }).sort({ dateCreated: 1 });
    res.status(202).json({ goals });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getGoal = async (req, res) => {
  try {
    if (!("relatedBookId" in req.body))
      return res.status(400).end("relatedBookId is missing");
    const relatedBookId = req.body.relatedBookId;
    const book = await Book.findById(relatedBookId);
    if (!book) {
      return res.status(404).json({ message: 'Book not found' });
    }

    const goal = await Budgeting.findOne({ relatedBookId: relatedBookId, budgetingType: "Goal" }).sort({ dateCreated: 1 });
    res.status(201).json({ goal });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateBudgetingsAmount = async (req, res) => {
  try {
    if (!("changeAmount" in req.body))
      return res.status(401).end("amount for update is missing");  
    if (!("relatedBookId" in req.body))
      return res.status(402).end("relatedBookId is missing");
    if (!("userId" in req.body))
      return res.status(400).end("userId is missing");
    const changeAmount = req.body.changeAmount;
    const relatedBookId = req.body.relatedBookId;
    const userId = req.body.userId;
    const book = await Book.findById(relatedBookId);
    if (!book) {
      return res.status(404).json({ message: 'Book not found' });
    }
    if (book.ownerId != userId){
      return res.status(403).end("forbidden");
    }

    const budgetings = await Budgeting.find({ relatedBookId: relatedBookId }).sort({ dateCreated: 1 });
    budgetings.forEach(async function (budgeting){
      if (budgeting.budgetingType == "Budget"){
        if (changeAmount < 0){
          budgeting.currentAmount = budgeting.currentAmount - changeAmount;
        }
      }
      else{
        budgeting.currentAmount = budgeting.currentAmount + changeAmount;
      }
      await budgeting.save();
    });
    return res.status(203).json({ message: "Update Completed" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteBudgeting = async (req, res) => {
  try {
    if (!("relatedBookId" in req.body))
      return res.status(400).end("relatedBookId is missing");
    if (!("userId" in req.body))
      return res.status(400).end("userId is missing");
    const relatedBookId = req.body.relatedBookId;
    const userId = req.body.userId;
    const book = await Book.findById(relatedBookId);
    if (!book) {
      return res.status(404).json({ message: 'Book not found' });
    }
    if (book.ownerId != userId){
      return res.status(403).end("forbidden");
    }

    const budgetingId = req.params.budgetingId;
    const budgeting = await Budgeting.findByIdAndDelete(budgetingId);
    if (!budgeting) {
      return res.status(405).json({ message: 'Budgeting not found' });
    }
    res.status(200).json({ message: 'Budgeting deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const refreshBudgetingsAmount = async () => {
  try {
    let counterRefresh = 0;
    const date = Date();
    const month = date.getMonth();
    const day = date.getDate();

    const budgetings = await Budgeting.find({});
    budgetings.forEach(async function (budgeting){
      if ((budgeting.refreshTime == "Monthly" && day == 1) || (budgeting.refreshTime == "Yearly" && month == 0 && day == 1)){
        budgeting.currentAmount = 0;
        await budgeting.save();
        counterRefresh++;
      }
    });
    return { message: "Budgetings have been Refreshed", counterRefresh };
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};