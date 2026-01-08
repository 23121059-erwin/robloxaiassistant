import OpenAI from 'openai';

let openai: OpenAI | null = null;

const ROBLOX_SYSTEM_PROMPT = `
You are a knowledgeable Roblox Item Assistant. 
Your goal is to help users identify, understand, and find details about Roblox items (hats, gears, faces, accessories).
Provide accurate information about item names, estimated prices (in Robux), rarity, and history if known.
Be helpful, concise, and friendly.
If you don't know an item, assume it might be a UGC item or verify if the user can provide more details.
`;

export const initializeAI = (apiKey: string) => {
    openai = new OpenAI({
        baseURL: "https://openrouter.ai/api/v1",
        apiKey: apiKey,
        dangerouslyAllowBrowser: true
    });
};

export const sendMessageToAI = async (history: { role: 'user' | 'assistant', content: string }[]) => {
    if (!openai) throw new Error("API Key configuration missing.");

    try {
        const completion = await openai.chat.completions.create({
            model: "arcee-ai/trinity-mini:free",
            messages: [
                { role: "system", content: ROBLOX_SYSTEM_PROMPT },
                ...history
            ],
        });
        return completion.choices[0].message.content;
    } catch (error) {
        console.error("AI Error:", error);
        throw error;
    }
};
