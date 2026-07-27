import { NextRequest, NextResponse } from "next/server";
import { generateWithProvider } from "@/lib/ai-provider";

export async function POST(request: NextRequest) {
  try {
    const { prompt, type, tone, language, modelId } = await request.json();

    if (!prompt?.trim()) {
      return NextResponse.json({ error: "Prompt is required" }, { status: 400 });
    }

    const langLabel = language === "id" ? "Bahasa Indonesia" : "English";

    const systemInstruction = `You are Luminary, a world-class creative content writer assistant.
Your task is to generate high-quality ${type} content.
Tone/style: ${tone}.
Always write in ${langLabel}.
Output ONLY the content itself — no meta-commentary, no explanations, no labels.
Make the output ready to use directly.`;

    const userPrompt = `Create a ${type} with the following brief:\n\n${prompt}`;

    const result = await generateWithProvider({ systemInstruction, userPrompt, modelId });

    return NextResponse.json({ result });
  } catch (error) {
    console.error("[API/content]", error);
    const message = error instanceof Error ? error.message : "Failed to generate content. Please try again.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
