
import { GoogleGenAI, Type } from "@google/genai";

/**
 * Robust AI initialization helper.
 */
const getAI = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey || apiKey === 'undefined') {
    throw new Error("API Key not found. Please ensure you have selected an API key.");
  }
  return new GoogleGenAI({ apiKey });
};

/**
 * Robustly extracts and parses JSON from a string that might contain
 * markdown blocks or trailing hallucinated text.
 */
const safeJsonParse = (text: string | undefined) => {
  if (!text) {
    throw new Error("The AI returned an empty response.");
  }

  try {
    // 1. Remove markdown code blocks
    let cleaned = text.replace(/```json/g, '').replace(/```/g, '').trim();

    // 2. Extract only the portion between the first { and the last }
    // This solves "Data read, but end of buffer not reached" garbage text issues.
    const startIdx = cleaned.indexOf('{');
    const lastIdx = cleaned.lastIndexOf('}');
    
    if (startIdx === -1 || lastIdx === -1) {
      // Try array format if object not found
      const startArr = cleaned.indexOf('[');
      const lastArr = cleaned.lastIndexOf(']');
      if (startArr !== -1 && lastArr !== -1) {
        cleaned = cleaned.substring(startArr, lastArr + 1);
      } else {
        throw new Error("No valid JSON structure found in response.");
      }
    } else {
      cleaned = cleaned.substring(startIdx, lastIdx + 1);
    }

    return JSON.parse(cleaned);
  } catch (e) {
    console.error("JSON Parse Error. Raw text sample:", text.substring(0, 500));
    throw new Error("Failed to parse AI response. The model returned malformed data.");
  }
};

export const chatWithAssistant = async (history: { role: 'user' | 'model', text: string }[], message: string) => {
  try {
    const ai = getAI();
    const chat = ai.chats.create({
      model: 'gemini-3-flash-preview',
      config: {
        systemInstruction: "You are a world-class career strategist. Keep responses professional, concise, and helpful.",
      }
    });

    const response = await chat.sendMessage({ message });
    return response.text || "I couldn't generate a response.";
  } catch (error: any) {
    console.error("Chat Error:", error);
    if (error.message?.includes("Requested entity was not found")) {
      window.aistudio?.openSelectKey();
    }
    throw error;
  }
};

export const matchResumeToJob = async (resumeText: string, jobDescription: string) => {
  try {
    const ai = getAI();
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Match this resume to the job description. Provide a JSON response.
      
      RESUME: ${resumeText.substring(0, 4000)}
      JOB: ${jobDescription.substring(0, 2000)}`,
      config: {
        temperature: 0.1, // Lower temperature to prevent hallucinations/looping
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            score: { type: Type.NUMBER },
            rejectionRisks: { type: Type.ARRAY, items: { type: Type.STRING } },
            skillGaps: { 
              type: Type.ARRAY, 
              items: { 
                type: Type.OBJECT,
                properties: {
                  skill: { type: Type.STRING },
                  gapType: { type: Type.STRING },
                  impactOnMatch: { type: Type.STRING }
                }
              } 
            },
            bridgeRoadmap: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  step: { type: Type.STRING },
                  learningPathSuggestion: { type: Type.STRING },
                  mockInterviewFocus: { type: Type.STRING }
                }
              }
            }
          },
          required: ["score", "rejectionRisks", "skillGaps", "bridgeRoadmap"]
        }
      }
    });
    return safeJsonParse(response.text);
  } catch (error: any) {
    console.error("Match Error:", error);
    throw error;
  }
};

export const generateRecruiterResume = async (userDetails: any, templateType: string) => {
  try {
    const ai = getAI();
    // Using flash for resume generation as it's less prone to the looping bug seen in the user's error report
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Convert these details into an ATS-optimized resume. 
      Details: ${JSON.stringify(userDetails)}`,
      config: {
        temperature: 0.1,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            summary: { type: Type.STRING },
            experience: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  role: { type: Type.STRING },
                  company: { type: Type.STRING },
                  duration: { type: Type.STRING },
                  achievements: { type: Type.ARRAY, items: { type: Type.STRING } }
                }
              }
            },
            skills: { type: Type.ARRAY, items: { type: Type.STRING } },
            education: { type: Type.ARRAY, items: { type: Type.STRING } }
          },
          required: ["summary", "experience", "skills", "education"]
        }
      }
    });
    return safeJsonParse(response.text);
  } catch (error: any) {
    console.error("Resume Generation Error:", error);
    throw error;
  }
};
