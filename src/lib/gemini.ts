import { GoogleGenAI, ThinkingLevel, Modality } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export interface GeminiOptions {
  modelName?: string;
  useSearch?: boolean;
  useThinking?: boolean;
  jsonMode?: boolean;
}

export async function callGemini(prompt: string, systemInstruction?: string, options?: GeminiOptions) {
  let model = options?.modelName || "gemini-3-flash-preview";
  
  if (options?.useThinking) {
    model = "gemini-3.1-pro-preview";
  }

  const config: any = {};
  if (systemInstruction) config.systemInstruction = systemInstruction;
  
  if (options?.useSearch) {
    config.tools = [{ googleSearch: {} }];
  }
  
  if (options?.useThinking) {
    config.thinkingConfig = { thinkingLevel: ThinkingLevel.HIGH };
  }

  if (options?.jsonMode) {
    config.responseMimeType = "application/json";
  }

  const response = await ai.models.generateContent({
    model,
    contents: prompt,
    config
  });
  return response.text;
}

export async function callGeminiTTS(text: string) {
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash-preview-tts",
    contents: [{ parts: [{ text }] }],
    config: {
      responseModalities: [Modality.AUDIO],
      speechConfig: {
        voiceConfig: {
          prebuiltVoiceConfig: { voiceName: 'Kore' },
        },
      },
    },
  });
  
  const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
  return base64Audio;
}
