import express from 'express';
import { createBook, getUserBooks, chooseUserBook, deleteBook } from '../controllers/bookController.mjs';
import isAuthenticated from '../middlewares/isAuthenticated.mjs';

const router = express.Router();

router.post('/', isAuthenticated, createBook);
router.get('/:userId', isAuthenticated, getUserBooks);
router.get('/:bookId', isAuthenticated, chooseUserBook);
router.delete('/:bookId', isAuthenticated, deleteBook);

export default router;