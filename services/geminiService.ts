import { GoogleGenAI, Chat } from "@google/genai";

const apiKey = process.env.API_KEY || '';

// We will recreate the client/model on each request or manage a singleton if the key is static.
// Since the key comes from env, a singleton is fine.
let ai: GoogleGenAI | null = null;

const getAIClient = (): GoogleGenAI => {
  if (!ai) {
    ai = new GoogleGenAI({ apiKey });
  }
  return ai;
};

export const createChatSession = async (useThinking: boolean = false): Promise<Chat> => {
  const client = getAIClient();
  
  const modelName = 'gemini-3-pro-preview';
  
  const config: any = {
    systemInstruction: "You are EcoBot, a helpful AI assistant for the EcoTrack platform. You help users coordinate cleanups, understand waste management, and navigate the app. Be concise, motivating, and eco-friendly.",
  };

  if (useThinking) {
    config.thinkingConfig = { thinkingBudget: 32768 };
  }

  const chat = client.chats.create({
    model: modelName,
    config: config,
  });

  return chat;
};

export const sendMessageToGemini = async (
  chatSession: Chat,
  message: string
): Promise<string> => {
  try {
    const result = await chatSession.sendMessage({ message });
    return result.text || "";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Sorry, I'm having trouble connecting to the eco-network right now. Please try again later.";
  }
};