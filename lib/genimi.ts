import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);

export async function summarizeWithGemini(transcript: string, prompt: string) {
    const model = genAI.getGenerativeModel({  model: "gemini-1.5-flash" });

    const input = `
            You are an AI meeting notes assistant.
            Transcript: ${transcript}

            Instruction: ${prompt}
            `;

    const result = await model.generateContent(input);
    return result.response.text();
}
