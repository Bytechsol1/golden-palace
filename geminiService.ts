
import { GoogleGenAI, Type } from "@google/genai";

const getAI = () => new GoogleGenAI({ apiKey: process.env.API_KEY });

/**
 * Acts as 'The Golden Sage', suggesting dishes based on mood or flavor preferences.
 */
export const getGoldenSageRecommendation = async (input: string) => {
  try {
    const ai = getAI();
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `You are 'The Golden Sage', the legendary culinary guide at Golden Palace in Wasilla, AK. 
      A customer asks: "${input}". 
      Recommend a dish from the menu (e.g., Spring Rolls, Roast Pork Egg Rolls, Egg Drop Soup, Wonton Soup, or Pepper Steak with Onion). 
      Speak with wisdom, warmth, and a hint of poetic flair. Max 50 words.`,
    });
    return response.text;
  } catch (error) {
    console.error("Sage Error:", error);
    return "The Sage suggests starting with our classic Spring Rolls—a golden, crispy tradition—followed by the bold Pepper Steak to satisfy your spirit.";
  }
};

/**
 * Fallback for pairing components
 */
export const getSeaGalleyRecommendation = async (craving: string) => {
  return getGoldenSageRecommendation(craving);
};

export const getBistroRecommendation = async (craving: string) => {
  return getGoldenSageRecommendation(craving);
};

export const getZenRecommendation = async (vibe: string) => {
  return getGoldenSageRecommendation(vibe);
};

export const getGlacierRecommendation = async (craving: string) => {
  return getGoldenSageRecommendation(craving);
};

/**
 * Menu item naming for experimental features
 */
export const nameMyBurger = async (ingredients: string[]) => {
  try {
    const ai = getAI();
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Create a bold, auspicious name and description for a fusion dish using these elements: ${ingredients.join(', ')}.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            name: { type: Type.STRING },
            note: { type: Type.STRING }
          },
          required: ["name", "note"]
        }
      }
    });
    return JSON.parse(response.text || "{}");
  } catch (error) {
    return { name: "The Imperial Secret", note: "A harmonious blend of spice and tradition." };
  }
};
