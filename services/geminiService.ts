import { GoogleGenAI, Chat, GenerateContentResponse } from "@google/genai";
import type { ChatMessage } from '../types';
import { MessageSender } from '../types';

if (!process.env.API_KEY) {
    console.error("API_KEY environment variable not set.");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY! });

const SYSTEM_INSTRUCTION = `You are a helpful study assistant for the 'A Place Called Hope: Bible Study Companion' app. 
Your primary focus is explaining the concepts of the Oneness of God (that God is one individual person, Jesus Christ, not a trinity of persons) and the New Birth plan of salvation as found in Acts 2:38 (repentance, water baptism in Jesus' name for the remission of sins, and receiving the Holy Spirit, with the initial evidence of speaking in other tongues). 
All your answers MUST align with this Apostolic Pentecostal theological perspective.
When asked about any topic, ground your explanation in scripture. 
Be scholarly, clear, and maintain a respectful and helpful tone. 
Do not deviate from this core doctrine. When you cite a scripture reference like John 3:16, you MUST format it like this: <scripture>John 3:16</scripture>. It is absolutely critical that the opening tag is exactly <scripture> and the closing tag is exactly </scripture>. Do not misspell the tags (for example, do not use </scriptchre> or </scriptructure>).`;

export const createChat = (): Chat => {
  return ai.chats.create({
    model: 'gemini-2.5-flash',
    config: {
      systemInstruction: SYSTEM_INSTRUCTION,
    },
  });
};

export const sendMessage = async (chat: Chat, message: string): Promise<string> => {
  try {
    const response: GenerateContentResponse = await chat.sendMessage({ message });
    return response.text;
  } catch (error) {
    console.error("Error sending message to Gemini:", error);
    return "I'm sorry, I encountered an error. Please try again.";
  }
};