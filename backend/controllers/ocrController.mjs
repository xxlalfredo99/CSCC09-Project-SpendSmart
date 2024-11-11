import Tesseract from "tesseract.js";
import fs from "fs";
import { formatExtractedData } from "../utils/ocrHelper.js";
import processOcrDataWithGemini from "../utils/geminiHelper.js";
import Transaction from "../models/Transaction.mjs";

export const uploadAndExtract = async (req, res) => {
  try {
    const file = req.file;
    if (!file) {
      console.error("No file uploaded");
      return res.status(400).json({ message: "No file uploaded" });
    }

    console.log("Starting OCR on file:", file.path);
    const extractedText = await Tesseract.recognize(file.path, "eng", {
      logger: (m) => console.log("Tesseract log:", m),
    });

    console.log("OCR extraction completed.");

    const formattedData = await processOcrDataWithGemini({
      text: extractedText.data.text,
      prompt: `Extract the vendor, date, and amount from the following text. Provide the results in JSON format as an array of objects with keys "vendor", "amount", and "date".`,
    });

    res.status(200).json({ finalData: formattedData });
  } catch (error) {
    console.error("Error in OCR processing:", error);
    res
      .status(500)
      .json({ message: "Failed to process OCR", error: error.message });
  } finally {
    if (req.file && fs.existsSync(req.file.path)) {
      fs.unlinkSync(req.file.path);
      console.log("Temporary file deleted.");
    }
  }
};

export const saveTransactions = async (req, res) => {
  try {
    const { transactions } = req.body;
    if (!transactions || !Array.isArray(transactions)) {
      return res.status(400).json({ message: "Invalid transactions data" });
    }

    const savedTransactions = await Transaction.insertMany(transactions);
    res
      .status(201)
      .json({ message: "Transactions saved successfully", savedTransactions });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
