
import { GoogleGenAI, Type } from "@google/genai";
import { AnalysisResponse, AnalysisMode, GroundingSource } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export interface EnhancedAnalysisResponse extends AnalysisResponse {
  sources: GroundingSource[];
}

export const analyzeImage = async (
  base64Image: string, 
  mode: AnalysisMode,
  knownPeople: string[] = [], 
  knownPlates: string[] = []
): Promise<EnhancedAnalysisResponse> => {
  const contextStr = mode === 'FACE' 
    ? `Known Local Personnel: ${knownPeople.join(', ')}.`
    : `Known Local Plates: ${knownPlates.join(', ')}.`;

  const focusInstruction = mode === 'FACE'
    ? `FOCUS: Detect and recognize FACES. 
       STEP 1: Check if the face resembles 'Known Local Personnel'.
       STEP 2: If not found locally, use Google Search to identify if this is a public figure or a person whose name is available on the internet.
       If identified, use their real name as 'id'. If not identified anywhere, use 'Unknown Subject'.`
    : `FOCUS: Detect and recognize VEHICLE LICENSE PLATES. Extract the exact alphanumeric text.`;

  const modelConfig: any = {
    responseMimeType: "application/json",
    responseSchema: {
      type: Type.OBJECT,
      properties: {
        faces: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING },
              ageRange: { type: Type.STRING },
              emotion: { type: Type.STRING },
              gender: { type: Type.STRING },
              confidence: { type: Type.NUMBER },
              features: { type: Type.ARRAY, items: { type: Type.STRING } },
              externalSource: { type: Type.STRING, description: "Mention if identity was found via web search" },
            },
            required: ["id", "confidence"],
          },
        },
        plates: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              number: { type: Type.STRING },
              region: { type: Type.STRING },
              vehicleType: { type: Type.STRING },
              color: { type: Type.STRING },
              confidence: { type: Type.NUMBER },
            },
            required: ["number", "confidence"],
          },
        },
        summary: { type: Type.STRING },
      },
      required: ["faces", "plates", "summary"],
    },
  };

  // Only use googleSearch tool for FACE mode to identify people
  if (mode === 'FACE') {
    modelConfig.tools = [{ googleSearch: {} }];
  }

  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: {
      parts: [
        {
          inlineData: {
            mimeType: 'image/jpeg',
            data: base64Image,
          },
        },
        {
          text: `Analyze this image for security purposes.
          
          TASK: ${mode === 'FACE' ? 'FACIAL RECOGNITION & IDENTITY SEARCH' : 'LICENSE PLATE RECOGNITION'}
          
          CONTEXT: ${contextStr}
          
          INSTRUCTION:
          1. ${focusInstruction}
          2. Also extract secondary details (Age/Emotion for faces; Vehicle Type/Color for plates).
          3. Provide a brief security summary.
          
          Return JSON format.`,
        },
      ],
    },
    config: modelConfig,
  });

  const result = JSON.parse(response.text || '{}') as AnalysisResponse;
  
  // Extract grounding metadata if available
  const sources: GroundingSource[] = [];
  const groundingChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks;
  if (groundingChunks) {
    groundingChunks.forEach((chunk: any) => {
      if (chunk.web) {
        sources.push({
          title: chunk.web.title || 'Web Source',
          uri: chunk.web.uri
        });
      }
    });
  }

  return { ...result, sources };
};
