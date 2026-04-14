import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export async function getForecast(history: number[], context: string = "Standard operations"): Promise<number[]> {
  try {
    const prompt = `
      You are an expert energy grid analyst. 
      Given the following historical energy consumption data (in MWh) for the last 24 hours:
      ${JSON.stringify(history)}
      
      Context: ${context}
      
      Predict the energy consumption for the next 12 hours. 
      Provide the output as a JSON array of numbers only.
      Example: [34500, 35000, ...]
    `;

    const response = await ai.models.generateContent({
      model: "gemini-2.0-flash",
      contents: prompt,
    });

    const text = response.text || "";
    const match = text.match(/\[.*\]/s);
    
    if (match) {
      return JSON.parse(match[0]);
    }
    throw new Error("Invalid response format from AI");
  } catch (error) {
    console.error("Forecasting error:", error);
    // Fallback logic
    const lastVal = history[history.length - 1] || 35000;
    return Array.from({ length: 12 }, (_, i) => lastVal + Math.sin(i) * 2000);
  }
}
