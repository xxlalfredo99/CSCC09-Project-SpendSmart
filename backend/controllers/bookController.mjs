import Book from "../models/Book.mjs";
import mongoose from "mongoose";

export const getBooks = async (req, res) => {
  try {
    const userId = req.session.passport.user;

    if (!userId) {
      return res
        .status(401)
        .json({ message: "Unauthorized: User ID not found." });
    }

    let books = await Book.find({ ownerId: userId });

    if (books.length === 0) {
      const dailyExpensesBook = new Book({
        bookName: "Daily Expenses",
        ownerId: userId,
      });

      await dailyExpensesBook.save();
      books.push(dailyExpensesBook);

      console.log(`Default book "Daily Expenses" created for user ${userId}.`);
    }

    res.status(200).json({ books });
  } catch (error) {
    console.error("Error fetching books:", error);
    res.status(500).json({ message: "Failed to fetch books." });
  }
};

export const createBook = async (req, res) => {
  try {
    const { bookName } = req.body;
    if (!bookName) {
      return res.status(400).json({ message: "Book name is required." });
    }

    const userId = req.session.passport.user;
    if (!userId) {
      return res
        .status(401)
        .json({ message: "Unauthorized: User ID not found." });
    }

    const newBook = new Book({
      bookName,
      ownerId: userId,
    });

    await newBook.save();
    res
      .status(201)
      .json({ message: "Book created successfully.", book: newBook });
  } catch (error) {
    console.error("Error creating book:", error);
    res.status(500).json({ message: "Failed to create book." });
  }
};

export const updateBook = async (req, res) => {
  try {
    const { id } = req.params;
    const { bookName } = req.body;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "Invalid book ID." });
    }

    const userId = req.session.passport.user;
    if (!userId) {
      return res
        .status(401)
        .json({ message: "Unauthorized: User ID not found." });
    }

    const book = await Book.findOneAndUpdate(
      { _id: id, ownerId: userId },
      { bookName },
      { new: true },
    );

    if (!book) {
      return res.status(404).json({ message: "Book not found." });
    }

    res.status(200).json({ message: "Book updated successfully.", book });
  } catch (error) {
    console.error("Error updating book:", error);
    res.status(500).json({ message: "Failed to update book." });
  }
};

export const deleteBook = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "Invalid book ID." });
    }

    const userId = req.session.passport.user;
    if (!userId) {
      return res
        .status(401)
        .json({ message: "Unauthorized: User ID not found." });
    }

    const book = await Book.findOneAndDelete({ _id: id, ownerId: userId });

    if (!book) {
      return res.status(404).json({ message: "Book not found." });
    }

    res.status(200).json({ message: "Book deleted successfully." });
  } catch (error) {
    console.error("Error deleting book:", error);
    res.status(500).json({ message: "Failed to delete book." });
  }
};
