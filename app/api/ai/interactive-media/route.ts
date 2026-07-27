import { NextRequest, NextResponse } from "next/server";
import { generateWithProvider } from "@/lib/ai-provider";

export async function POST(request: NextRequest) {
  try {
    const { prompt, mode = "branching", modelId } = await request.json();

    if (!prompt?.trim()) {
      return NextResponse.json({ error: "Prompt is required" }, { status: 400 });
    }

    const modeInstructions: Record<string, string> = {
      branching: `Design a Branching Narrative structure. Include:
- Story premise and setting (2-3 sentences)
- 3 key decision points, each with:
  * The situation/choice presented to the reader
  * 2-3 possible choices
  * Brief outcome summary for each path
- Emotional stakes and what makes each branch meaningful
- Suggested ending variations (good/neutral/bad or multiple endings)
Make the narrative engaging and the choices feel genuinely impactful.`,
      experience: `Design an Immersive Experience blueprint. Include:
- Core concept and emotional journey
- Environment/space description (visual, audio, tactile cues)
- User interaction touchpoints (what users can do/explore)
- Progressive revelation — how the story/content unfolds
- Climax moment and resolution
- Technology suggestions (AR, VR, projection mapping, etc.)
Make it rich in sensory detail and emotionally resonant.`,
      dialogue: `Write an Interactive Dialogue system. Include:
- Character profile (name, personality, motivation, speech pattern)
- 3 conversation branches based on different player approaches:
  * Friendly/cooperative path
  * Curious/investigative path
  * Aggressive/confrontational path
- For each branch: 3-4 exchanges with NPC responses
- Hidden information the NPC only reveals in specific branches
- Tone and subtext guidelines for voice actors
Make the dialogue feel natural, reactive, and character-consistent.`,
    };

    const systemInstruction = `You are Luminary, an expert AI creative partner for interactive media and immersive storytelling.
You help creators design experiences where the audience is an active participant, not a passive consumer.
Think in terms of agency, emotion, consequence, and surprise.
${modeInstructions[mode] ?? modeInstructions.branching}
Output in the same language as the user's input.`;

    const userPrompt = `Interactive experience concept: ${prompt}`;

    const result = await generateWithProvider({ systemInstruction, userPrompt, modelId });

    return NextResponse.json({ result });
  } catch (error) {
    console.error("[API/interactive-media]", error);
    const message =
      error instanceof Error ? error.message : "Failed to generate interactive media content.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
