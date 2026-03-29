import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export async function convertLessonToStory(lesson: string, grade: string) {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Convert the following lesson for a ${grade} student into an engaging, easy-to-understand story. The story should cover all key concepts of the lesson but in a narrative format that is fun to read.

Lesson:
${lesson}`,
    config: {
      temperature: 0.7,
      topP: 0.95,
      topK: 64,
    },
  });

  return response.text;
}

export async function generateVideoStory(prompt: string) {
  // We create a new instance here to ensure we use the latest API key if selected via dialog
  const videoAi = new GoogleGenAI({ apiKey: process.env.API_KEY || process.env.GEMINI_API_KEY || "" });
  
  let operation = await videoAi.models.generateVideos({
    model: 'veo-3.1-fast-generate-preview',
    prompt: `A cinematic, educational animation for children: ${prompt}`,
    config: {
      numberOfVideos: 1,
      resolution: '720p',
      aspectRatio: '16:9'
    }
  });

  return operation;
}

export async function getOperationStatus(operationId: any) {
  const videoAi = new GoogleGenAI({ apiKey: process.env.API_KEY || process.env.GEMINI_API_KEY || "" });
  return await videoAi.operations.getVideosOperation({ operation: operationId });
}

export async function getAIChatResponse(message: string, history: { role: string; parts: string }[] = []) {
  const chat = ai.chats.create({
    model: "gemini-3-flash-preview",
    config: {
      systemInstruction: "You are Navdrash AI, a helpful assistant for career advice, educational explanations, and story recommendations. You help students understand lessons and job seekers find the best career paths. Keep responses concise and encouraging.",
    },
  });

  const response = await chat.sendMessage({ message });
  return response.text;
}

export async function generateResumeSuggestions(resumeData: any) {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Analyze this resume data and provide 3-5 specific suggestions to make it more ATS-friendly and professional. Focus on keywords, formatting, and impact-driven bullet points.

Resume Data:
${JSON.stringify(resumeData, null, 2)}`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          suggestions: {
            type: Type.ARRAY,
            items: { type: Type.STRING }
          }
        },
        required: ["suggestions"]
      }
    }
  });

  try {
    return JSON.parse(response.text).suggestions;
  } catch (e) {
    return ["Focus on using action verbs", "Include relevant keywords from job descriptions", "Quantify your achievements where possible"];
  }
}
