// utils/geminiHelper.js

import { GoogleGenerativeAI } from "@google/generative-ai";

// Utility function to ensure the date includes a year (defaults to 2024 if missing)
const ensureYearInDate = (dateString) => {
  // Regular expression to check for a four-digit year
  const yearRegex = /\b\d{4}\b/;

  if (!yearRegex.test(dateString)) {
    // Append the default year
    // Check if the date string already has a month and day
    const parts = dateString.trim().split(/[-\/\.]/);
    if (parts.length === 2) {
      // Assume format is MM-DD or DD-MM
      dateString += '-2024';
    } else if (parts.length === 1) {
      // Assume only month is provided
      dateString += '-01-2024';
    } else {
      // If format is unexpected, default to 2024-01-01
      return '2024-01-01';
    }
  }

  const date = new Date(dateString);
  if (isNaN(date)) return ''; // Return empty string if invalid date

  // Format to 'YYYY-MM-DD'
  return date.toISOString().split('T')[0];
};

const API_KEY = process.env.GEMINI_API_KEY || process.env.API_KEY;
const MODEL_ID = process.env.MODEL_ID || "gemini-1.5-flash"; 

const genAI = new GoogleGenerativeAI(API_KEY);

const processOcrDataWithGemini = async ({ text, prompt }) => {
  try {
    const model = genAI.getGenerativeModel({ model: MODEL_ID });
    const fullPrompt = `${prompt}\n\n${text}`;
    const result = await model.generateContent(fullPrompt);

    let generatedText = result.response.text();
    console.log("Raw generated text from AI:", generatedText);

    generatedText = generatedText.replace(/```json|```/g, '').trim();

    let parsedData;
    try {
      parsedData = JSON.parse(generatedText);
    } catch (error) {
      console.error("Error parsing generated text as JSON:", error);
      throw new Error("Failed to parse AI response as JSON");
    }

    // Ensure each transaction's date includes a year
    parsedData = parsedData.map((transaction, index) => {
      if (!transaction.date) {
        throw new Error(`Missing date for transaction ${index + 1}`);
      }
      const formattedDate = ensureYearInDate(transaction.date);
      if (!formattedDate) {
        throw new Error(`Invalid date format for transaction ${index + 1}`);
      }
      return {
        ...transaction,
        date: formattedDate,
      };
    });

    return parsedData;
  } catch (error) {
    console.error("Error in processOcrDataWithGemini:", error.message);
    throw new Error("Failed to process data with Gemini AI");
  }
};

export default processOcrDataWithGemini;
