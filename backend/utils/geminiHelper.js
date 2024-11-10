import { GoogleGenerativeAI } from "@google/generative-ai";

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

    return parsedData;
  } catch (error) {
    console.error("Error in processOcrDataWithGemini:", error.message);
    throw new Error("Failed to process data with Gemini AI");
  }
};

export default processOcrDataWithGemini;