import { GoogleGenAI, Type } from "@google/genai";
import { OptimizationResult } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const optimizeN8nNode = async (
  inputJson: string,
  userRequest: string
): Promise<OptimizationResult> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `
        You are a Senior DevOps Engineer and n8n Workflow Expert.
        
        Task: Modify the provided n8n workflow JSON based on the user's specific request.
        
        Input JSON:
        ${inputJson}
        
        User Request:
        ${userRequest}
        
        Guidelines:
        1. Parse the JSON and locate the 'Execute Command' node.
        2. Modify the 'command' parameter (specifically the yt-dlp command) to fulfill the request.
        3. If the user asks for "all languages", use '--all-subs'.
        4. If the user asks to "store locally", ensure the output path is correctly formatted (e.g., using output templates like %(lang)s) to avoid overwriting files.
        5. Return a valid JSON object matching the Schema provided.
      `,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            updatedJson: {
              type: Type.STRING,
              description: "The full, valid, modified n8n workflow JSON string.",
            },
            explanation: {
              type: Type.STRING,
              description: "A brief explanation of the changes made to the command flags.",
            },
          },
          required: ["updatedJson", "explanation"],
        },
      },
    });

    const result = JSON.parse(response.text || "{}");
    
    // Safety check to ensure we got a string
    if (typeof result.updatedJson !== 'string') {
        // If the model returned the object directly as JSON instead of a stringified JSON inside the property
        // We might need to handle that, but the schema asks for a string.
        // If it returns an object structure, we stringify it.
        result.updatedJson = JSON.stringify(result.updatedJson, null, 2);
    }

    return result as OptimizationResult;
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw new Error("Failed to optimize the node. Please check your API key and try again.");
  }
};
