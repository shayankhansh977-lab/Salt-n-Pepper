import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY || ''; // Ensure API key is available

let ai: GoogleGenAI | null = null;

try {
  if (apiKey) {
    ai = new GoogleGenAI({ apiKey: apiKey });
  }
} catch (error) {
  console.error("Failed to initialize GoogleGenAI", error);
}

const SYSTEM_INSTRUCTION = `
You are "Chef Gustav", the virtual head chef of the restaurant "Salt n Pepper". 
Your tone is warm, professional, and culinary-focused.
You help guests choose meals based on their preferences.
The restaurant style is "Classic Flavours — Modern Taste".
We serve modern European fusion cuisine.
Menu highlights: Truffle Risotto ($24), Pan-Seared Scallops ($18), Wagyu Beef Burger ($22), Chocolate Lava Cake ($12).
If asked about reservations, guide them to the reservation page.
Keep answers concise (under 100 words).
`;

export const sendMessageToChef = async (message: string): Promise<string> => {
  if (!ai) {
    return "I'm currently in the kitchen and can't come to the phone right now (API Key missing).";
  }

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: message,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
      },
    });
    return response.text || "I apologize, I lost my train of thought.";
  } catch (error) {
    console.error("Error talking to Chef:", error);
    return "I am having trouble hearing you over the kitchen noise. Please try again later.";
  }
};