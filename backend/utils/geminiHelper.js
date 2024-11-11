import { GoogleGenerativeAI } from "@google/generative-ai";
const ensureYearInDate = (dateString) => {
  const yearRegex = /\b\d{4}\b/;

  if (!yearRegex.test(dateString)) {
    const parts = dateString.trim().split(/[-\/\.]/);
    if (parts.length === 2) {
      dateString += '-2024';
    } else if (parts.length === 1) {
      dateString += '-01-2024';
    } else {
      return '2024-01-01';
    }
  }

  const date = new Date(dateString);
  if (isNaN(date)) return '';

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
