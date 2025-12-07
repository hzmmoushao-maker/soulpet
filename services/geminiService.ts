import { GoogleGenAI } from "@google/genai";

const getClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    throw new Error("API Key not found");
  }
  return new GoogleGenAI({ apiKey });
};

export const analyzeGriefProfile = async (userInput: string): Promise<string> => {
  try {
    const ai = getClient();
    const model = "gemini-2.5-flash";
    
    const prompt = `
      You are an AI Intake Specialist for "SoulPet", a mixed-reality pet memorial platform.
      
      User Input (Description of their pet and loss): "${userInput}"
      
      Your task is to generate a preliminary "Memorial Plan" analysis in JSON format.
      Do not output raw JSON, output a friendly, comforting summary that includes:
      1. Identifying the pet's core personality trait based on the text (e.g., Playful, Loyal, Lazy, Guardian).
      2. Suggesting a "Favorite Spot" in the house to anchor the projection (e.g., "The sunny spot on the rug", "By the backdoor").
      3. A gentle, empathetic message explaining how SoulPet's behavioral AI can recreate that specific trait to help with closure.
      
      Keep the tone warm, respectful of the human-animal bond, and comforting. Max 150 words.
    `;

    const response = await ai.models.generateContent({
      model: model,
      contents: prompt,
    });

    return response.text || "Unable to generate analysis at this time.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Our intake system is currently offline. Please try again later.";
  }
};