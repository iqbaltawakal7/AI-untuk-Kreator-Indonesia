import { NextRequest, NextResponse } from "next/server";
import { generateWithProvider } from "@/lib/ai-provider";

export async function POST(request: NextRequest) {
  try {
    const { prompt, format = "concept", modelId } = await request.json();

    if (!prompt?.trim()) {
      return NextResponse.json({ error: "Prompt is required" }, { status: 400 });
    }

    const formatInstructions: Record<string, string> = {
      concept: `Create a detailed Creative Brief and Concept document. Include:
- Project overview and vision
- Target audience
- Tone and aesthetic direction
- Key messages across each media format (audio, visual, text, video)
- Suggested AI tools to use for each component
- Success criteria`,
      script: `Write a Multimedia Script with clear format labels for each media layer:
- [NARRATION] for voice/text
- [VISUAL] for on-screen imagery or animations
- [AUDIO] for music/sound effects
- [INTERACTION] for user engagement cues
Keep it structured, creative, and production-ready.`,
      storyboard: `Create a detailed Storyboard Guide with numbered scenes. For each scene include:
- Scene number and title
- Visual description (what the viewer sees)
- Audio/narration notes
- Duration (estimated)
- Transition to next scene
Make it clear enough for a creative team to execute.`,
      prompt: `Generate a comprehensive set of AI generator prompts for this project. Include:
- 3 Midjourney/image prompts (with style, mood, and technical details)
- 2 Runway/video prompts (with motion, atmosphere, and duration notes)
- 2 Suno/music prompts (with genre, mood, tempo, and instruments)
- 1 ElevenLabs voice prompt (character, tone, pace)
Format each clearly with the tool name as a header.`,
    };

    const systemInstruction = `You are Luminary, a world-class AI creative partner specializing in multimedia and multimodal experiences.
You help creators bridge the gap between imagination and execution across text, audio, visual, and video formats.
Your output should be inspiring, practical, and production-ready.
${formatInstructions[format] ?? formatInstructions.concept}
Output in the same language as the user's input.`;

    const userPrompt = `Multimedia project: ${prompt}`;

    const result = await generateWithProvider({ systemInstruction, userPrompt, modelId });

    return NextResponse.json({ result });
  } catch (error) {
    console.error("[API/multimedia]", error);
    const message =
      error instanceof Error ? error.message : "Failed to generate multimedia content.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
