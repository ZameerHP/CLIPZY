
import { GoogleGenAI, Type } from "@google/genai";

const API_KEY = process.env.API_KEY || '';

export const performTrendResearch = async (niche: string) => {
  if (!API_KEY) return "Simulation: No trending data.";

  const ai = new GoogleGenAI({ apiKey: API_KEY });
  const response = await ai.models.generateContent({
    model: 'gemini-3-pro-preview',
    contents: `Find the current trending topics and viral hooks in the ${niche} YouTube niche for today. Provide a summary of search volume and content ideas.`,
    config: {
      tools: [{ googleSearch: {} }]
    }
  });

  return response.text;
};

export const generateScript = async (topic: string, type: string) => {
  if (!API_KEY) return "Simulation mode active. Enter API Key for real script generation.";

  const ai = new GoogleGenAI({ apiKey: API_KEY });
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Write a viral YouTube ${type} script about: ${topic}. Include timestamps for scenes, a high-retention hook, and visual prompts for an AI image generator.`,
    config: {
      temperature: 0.9,
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING },
          hook: { type: Type.STRING },
          viralProbability: { type: Type.NUMBER, description: 'Percentage from 0 to 100' },
          scenes: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                timestamp: { type: Type.STRING },
                narration: { type: Type.STRING },
                visualPrompt: { type: Type.STRING }
              }
            }
          },
          seo: {
            type: Type.OBJECT,
            properties: {
              description: { type: Type.STRING },
              tags: { type: Type.ARRAY, items: { type: Type.STRING } }
            }
          }
        }
      }
    }
  });

  return JSON.parse(response.text);
};
