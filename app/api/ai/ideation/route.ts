import { NextRequest, NextResponse } from "next/server";
import { generateWithProvider } from "@/lib/ai-provider";

export async function POST(request: NextRequest) {
  try {
    const { topic, count = 8, mode = "generate", existingIdea, modelId } = await request.json();

    if (!topic?.trim()) {
      return NextResponse.json({ error: "Topic is required" }, { status: 400 });
    }

    let systemInstruction: string;
    let userPrompt: string;

    if (mode === "expand" && existingIdea) {
      systemInstruction = `You are Luminary, a creative ideation partner.
Your job is to take ONE idea and expand it into ${count} more specific, actionable sub-ideas or variations.
Each idea must be on its own line, starting with a dash (-).
No numbering. No explanations. Just the ideas.
Output in the same language as the user's input.`;
      userPrompt = `Topic: ${topic}\n\nExpand this idea into variations:\n${existingIdea}`;
    } else {
      systemInstruction = `You are Luminary, a world-class creative brainstorming partner.
Generate exactly ${count} creative, diverse, and actionable ideas for the given topic.
Rules:
- Each idea on its own line, starting with a dash (-)
- Be specific and concrete, not vague
- Mix different angles: practical, unconventional, bold, subtle
- No numbering, no categories, no explanations
- Output in the same language as the user's input`;
      userPrompt = `Generate ${count} creative ideas for: ${topic}`;
    }

    const raw = await generateWithProvider({ systemInstruction, userPrompt, modelId });

    const ideas = raw
      .split("\n")
      .map((line) => line.replace(/^[-–•*]\s*/, "").trim())
      .filter((line) => line.length > 0);

    return NextResponse.json({ ideas, raw });
  } catch (error) {
    console.error("[API/ideation]", error);
    const message = error instanceof Error ? error.message : "Failed to generate ideas. Please try again.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
