import { summarizeWithGemini } from "@/lib/genimi";
import { NextRequest, NextResponse } from "next/server";


export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { transcript, prompt } = body;

    if (!transcript || !prompt) {
      return NextResponse.json(
        { error: "Transcript and prompt are required." },
        { status: 400 }
      );
    }

    // 🔥 Call Gemini to generate summary
    const summary = await summarizeWithGemini(transcript, prompt);

    return NextResponse.json({ summary });
  } catch (error) {
    console.error("[SUMMARIZE_ERROR]", error);
    return NextResponse.json(
      { error: "Failed to generate summary." },
      { status: 500 }
    );
  }
}
