import Transaction from "../models/Transaction.mjs";
import Book from "../models/Book.mjs";

export const createTransaction = async (req, res) => {
  try {
    const {
      relatedBookId,
      category,
      tags,
      vendor,
      amount,
      dateOfTransaction,
      userId,
    } = req.body;
    if (!relatedBookId || !category || !amount || !dateOfTransaction) {
      return res
        .status(400)
        .json({ message: "All required fields must be filled." });
    }

    const book = await Book.findById(relatedBookId);
    if (!book) {
      return res.status(404).json({ message: "Book not found" });
    }

    const transaction = new Transaction({
      relatedBookId,
      category,
      tags,
      vendor,
      amount,
      dateOfTransaction,
      userId,
    });
    await transaction.save();
    res.status(201).json(transaction);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getTransactions = async (req, res) => {
  try {
    const { userId } = req.query;
    const transactions = await Transaction.find({ userId }).populate(
      "relatedBookId",
    );
    res.json(transactions);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteTransaction = async (req, res) => {
  try {
    const { transactionId } = req.params;
    const transaction = await Transaction.findByIdAndDelete(transactionId);
    if (!transaction) {
      return res.status(404).json({ message: "Transaction not found" });
    }
    res.status(200).json({ message: "Transaction deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getBooks = async (req, res) => {
  try {
    const books = await Book.find({ userId: req.user.id });
    res.json(books);
  } catch (error) {
    console.error("Error fetching books:", error);
    res.status(500).json({ message: "Failed to fetch books." });
  }
};
