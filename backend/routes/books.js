// Routes for managing books (routes/books.js)
import express from 'express';
import { createBook, getBooksByUser, deleteBook } from '../controllers/bookController.js';
import isAuthenticated from '../middlewares/isAuthenticated.js';

const router = express.Router();

router.post('/', isAuthenticated, createBook);

router.get('/', isAuthenticated, getBooksByUser);

router.delete('/:bookId', isAuthenticated, deleteBook);

export default router;
