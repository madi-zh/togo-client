import { GoogleGenAI, Type } from "@google/genai";
import { AiBreakdownResponse, Priority } from '../types';

// Initialize Gemini Client
// Note: In a real production app, you might proxy this through a backend to hide the key,
// but for this frontend-only demo, we use the environment variable directly.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const analyzeTaskWithGemini = async (taskTitle: string): Promise<AiBreakdownResponse> => {
  try {
    const model = 'gemini-2.5-flash';
    
    const response = await ai.models.generateContent({
      model,
      contents: `Analyze this task: "${taskTitle}". 
      1. Break it down into 3-5 smaller, actionable subtasks.
      2. Suggest a priority level (Low, Medium, High) based on urgency or complexity implied.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            subtasks: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "A list of actionable subtasks."
            },
            priority: {
              type: Type.STRING,
              enum: ["Low", "Medium", "High"],
              description: "Suggested priority level."
            }
          },
          required: ["subtasks", "priority"],
        }
      }
    });

    const text = response.text;
    if (!text) throw new Error("No response from AI");

    return JSON.parse(text) as AiBreakdownResponse;
  } catch (error) {
    console.error("Gemini analysis failed:", error);
    // Fallback if AI fails
    return {
      subtasks: [],
      priority: Priority.MEDIUM
    };
  }
};
