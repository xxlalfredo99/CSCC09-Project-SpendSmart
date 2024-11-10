
import Book from '../models/Book.mjs';

export const createBook = async (req, res) => {
  try {
    if (!("bookName" in req.body))
      return res.status(402).end("book name is missing");

    if (!("userId" in req.body))
      return res.status(403).end("userId is missing");
    const userId = req.body.userId;
    const bookName = req.body.bookName;

    const existingBook = await Book.findOne({ bookName: bookName, ownerId: userId });

    if (existingBook) {
      return res.status(401).json({ message: 'Book already exists.' });
    }
    
    const newBook = new Book({
      bookName: bookName,
      ownerId: userId,
    });
    await newBook.save();
    res.status(201).json({ newBook });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getUserBooks = async (req, res) => {
  try {
    if (!("userId" in req.body)) {
      return res.status(408).end("userId is missing");
    }
    const userId = req.body.userId;

    // Find books for the user
    let books = await Book.find({ ownerId: userId }).sort({ dateCreated: 1 });

    // If no books are found, create a default book "Daily Expenses"
    if (books.length === 0) {
      const defaultBook = new Book({
        bookName: "Daily Expenses",
        ownerId: userId,
      });
      await defaultBook.save();

      // Fetch the updated list with the new book
      books = [defaultBook];
    }

    res.status(201).json({ books });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const chooseUserBook = async (req, res) => {
  try {
    const bookId = req.params.bookId;
    const book = await Book.findOne({ _id: bookId });
    if (!book){
      return res.status(404).json({ message: 'Book not found' });
    }
    res.status(201).json({ book });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteBook = async (req, res) => {
  try {
    if (!("userId" in req.body))
      return res.status(400).end("userId is missing");
    const userId = req.body.userId;
    const bookId = req.params.bookId
    const book = await Book.findById(bookId);
    if (!book) {
      return res.status(404).json({ message: 'Book not found' });
    }
    if (book.ownerId != userId){
      return res.status(403).end("forbidden");
    }

    const deletedBook = await Book.findByIdAndDelete(bookId);
    if (!deletedBook) {
      return res.status(404).json({ message: 'Book not found' });
    }
    res.status(200).json({ message: 'Book deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
