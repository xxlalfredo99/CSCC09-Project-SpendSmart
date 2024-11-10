// Routes for OCR operations (routes/ocr.js)
import express from 'express';
import multer from 'multer';
import { uploadAndExtract, saveTransactions } from '../controllers/ocrController.js';
import isAuthenticated from '../middlewares/isAuthenticated.js';

const router = express.Router();

const upload = multer({ dest: 'uploads/' });

router.post('/upload', isAuthenticated, upload.single('document'), uploadAndExtract);

router.post('/save', isAuthenticated, saveTransactions);

export default router;
