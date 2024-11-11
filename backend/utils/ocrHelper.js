import Tesseract from "tesseract.js";
import fs from "fs";
import processOcrDataWithGemini from "../utils/geminiHelper.js";

export const formatExtractedData = (ocrData) => {
  return ocrData.map((item) => ({
    vendor: item.vendor || "Unknown Vendor",
    amount: parseFloat(item.amount) || 0,
    date: item.date || "YYYY/MM/DD",
  }));
};

export const uploadAndExtract = async (req, res) => {
  try {
    const file = req.file;
    if (!file) {
      return res.status(400).json({ message: "No file uploaded" });
    }

    const extractedText = await Tesseract.recognize(file.path, "eng", {
      logger: (m) => console.log(m),
    });

    const formattedData = await processOcrDataWithGemini({
      text: extractedText.data.text,
      prompt: `Given the following OCR results of bank statements, try to match each transaction and give me the corresponding vendor, date, and amount. Exclude pending in the amounts and give me the positive or negative numerical value only. Give me the results in this format: transaction vendor: VENDOR_NAME  amount: AMOUNT   date: YYYY/MM/DD. Each transaction should be separated by a new line.`,
    });

    const finalData = formatExtractedData(formattedData);

    res.status(200).json({ finalData });
  } catch (error) {
    console.error("Error processing OCR:", error);
    res.status(500).json({ message: error.message });
  } finally {
    if (req.file && fs.existsSync(req.file.path)) {
      fs.unlinkSync(req.file.path);
    }
  }
};
