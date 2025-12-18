
import { GoogleGenAI, Type } from "@google/genai";

const getAI = () => new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const generateStory = async (prompt: string) => {
  const ai = getAI();
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Write an immersive story based on this prompt: "${prompt}". 
    Format the output as a JSON object with two fields: 
    "story": string (the story text), 
    "mood": string (one of: happy, sad, intense, calm, mysterious).`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          story: { type: Type.STRING },
          mood: { type: Type.STRING }
        }
      }
    }
  });
  return JSON.parse(response.text);
};

export const generateAdCopy = async (product: string, target: string) => {
  const ai = getAI();
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Generate 3 professional ad variations for the following product: "${product}" targeting "${target}". 
    Format the output as a JSON array of objects, each with: 
    "headline": string, "body": string, "cta": string.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            headline: { type: Type.STRING },
            body: { type: Type.STRING },
            cta: { type: Type.STRING }
          }
        }
      }
    }
  });
  return JSON.parse(response.text);
};

export const getBusinessInsights = async (query: string, history: any[]) => {
  const ai = getAI();
  const chat = ai.chats.create({
    model: 'gemini-3-flash-preview',
    config: {
      systemInstruction: "You are a senior business strategist. Provide concise, high-level strategic insights. Use professional and direct tone. Format output in clear paragraphs."
    }
  });
  // We send only the last message for simplicity in this implementation
  const result = await chat.sendMessage({ message: query });
  return result.text;
};

export const getTravelGuide = async (destination: string) => {
  const ai = getAI();
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Act as an immersive travel guide for "${destination}". 
    Provide: 
    1. A short evocative description. 
    2. Three "Must See" locations. 
    3. One local secret. 
    Format as JSON: { "description": string, "locations": string[], "secret": string }`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          description: { type: Type.STRING },
          locations: { type: Type.ARRAY, items: { type: Type.STRING } },
          secret: { type: Type.STRING }
        }
      }
    }
  });
  return JSON.parse(response.text);
};
