import Book from '../models/Book.js';

export const createBook = async (req, res) => {
  try {
    const { bookId, ownerId, sharedId } = req.body;
    if (!bookId || !ownerId) {
      return res.status(400).json({ message: 'Book ID and Owner ID are required.' });
    }

    const newBook = new Book({
      bookId,
      ownerId,
      sharedId,
    });
    await newBook.save();
    res.status(201).json(newBook);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getBooksByUser = async (req, res) => {
  try {
    const { userId } = req.query;
    const books = await Book.find({ ownerId: userId });
    res.status(200).json(books);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteBook = async (req, res) => {
  try {
    const { bookId } = req.params;
    const book = await Book.findByIdAndDelete(bookId);
    if (!book) {
      return res.status(404).json({ message: 'Book not found' });
    }
    res.status(200).json({ message: 'Book deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
