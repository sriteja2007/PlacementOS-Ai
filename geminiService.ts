
import { GoogleGenAI, Type } from "@google/genai";

const getAI = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey || apiKey === 'undefined') {
    throw new Error("API Key not found.");
  }
  return new GoogleGenAI({ apiKey });
};

const safeJsonParse = (text: string | undefined) => {
  if (!text) throw new Error("Empty AI response.");
  const cleaned = text.replace(/```json/g, '').replace(/```/g, '').trim();
  return JSON.parse(cleaned);
};

export const chatWithAssistant = async (history: { role: 'user' | 'model', text: string }[], message: string) => {
  const ai = getAI();
  const chat = ai.chats.create({
    model: 'gemini-3-flash-preview',
    config: {
      systemInstruction: "You are a career strategist. Help users bridge the gap between their current skills and their dream roles.",
    }
  });
  const response = await chat.sendMessage({ message });
  return response.text;
};

export const matchResumeToJob = async (resumeText: string, jobDescription: string) => {
  const ai = getAI();
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Analyze resume vs JD.
    RESUME: ${resumeText}
    JD: ${jobDescription}`,
    config: {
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
};

export const generateRecruiterResume = async (userDetails: any, templateType: string) => {
  const ai = getAI();
  const response = await ai.models.generateContent({
    model: 'gemini-3-pro-preview',
    contents: `Expert Resume Writer. '${templateType}' style.
    Details: ${JSON.stringify(userDetails)}`,
    config: {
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
};
