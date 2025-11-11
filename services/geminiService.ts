import { GoogleGenAI, Chat } from "@google/genai";

// This check is for the build process and will be tree-shaken in production.
if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const model = 'gemini-2.5-flash';

export type Formality = 'Formal' | 'Casual' | 'Professional';

export const translateBanglishToEnglishStream = async (
    text: string,
    formality: Formality
): Promise<AsyncGenerator<any>> => {
    if (!text.trim()) {
        // Return an empty generator if there's no text
        return (async function* () {})();
    }

    const formalityInstruction = {
        'Formal': 'formal, grammatically correct English',
        'Casual': 'casual, conversational English',
        'Professional': 'professional, business-appropriate English',
    }[formality];

    const chat: Chat = ai.chats.create({
        model,
        config: {
            systemInstruction: `You are an expert linguist specializing in translating Banglish (a colloquial mix of Bengali and English) into ${formalityInstruction}. Your task is to provide a clean, accurate translation without any extra commentary, explanations, or conversational text. Only return the translated English text.`,
            temperature: 0.3,
            topP: 0.9,
        }
    });

    try {
        const stream = await chat.sendMessageStream({ 
            message: `Banglish Input: "${text}"`,
        });
        return stream;
    } catch (error) {
        console.error("Error translating text:", error);
        throw new Error("Failed to translate text. Please try again.");
    }
};
