
import { GoogleGenAI, Type } from "@google/genai";

export async function suggestMilestones(goalTitle: string): Promise<string[]> {
  try {
    if (!process.env.API_KEY) {
        // Return mock data if API key is not set.
        console.warn("API_KEY environment variable not set. Returning mock milestone suggestions.");
        return [
            `Define what '${goalTitle}' means to you`,
            "Break the goal into smaller pieces",
            "Set a deadline for the first piece",
            "Tell a friend about your goal"
        ];
    }
    
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

    const prompt = `You are an assistant helping individuals with learning disabilities to set achievable goals. 
    Given the goal "${goalTitle}", suggest 3-5 simple, clear, and actionable milestones to achieve it.
    Focus on small, encouraging steps. The language should be very simple and positive.`;
    
    const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              milestones: {
                type: Type.ARRAY,
                items: {
                  type: Type.STRING
                }
              }
            }
          }
        }
    });

    const jsonString = response.text.trim();
    const result = JSON.parse(jsonString);

    if (result && Array.isArray(result.milestones)) {
      return result.milestones;
    }
    
    return [];

  } catch (error) {
    console.error("Error fetching milestone suggestions from Gemini API:", error);
    // Return an empty array or some default suggestions in case of an error
    return [];
  }
}
