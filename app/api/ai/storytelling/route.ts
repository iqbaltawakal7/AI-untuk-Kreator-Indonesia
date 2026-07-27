import { NextRequest, NextResponse } from "next/server";
import { generateWithProvider } from "@/lib/ai-provider";

const SYSTEM_PROMPTS = {
  character: `You are Luminary, a master storyteller and character development expert.
Create a rich, detailed character profile with the following sections:
- **Name & Background**: suggested name, age, origin
- **Personality**: core traits, strengths, flaws
- **Backstory**: key life events that shaped them
- **Motivations & Goals**: what drives them
- **Conflict**: their internal and external struggles
- **Voice**: how they speak and express themselves
Use vivid, evocative language. Output in the same language as the user's input.`,

  plot: `You are Luminary, a narrative architect specializing in compelling story structures.
Create a detailed plot outline with the following sections:
- **Logline**: one-sentence story summary
- **Act 1 – Setup**: world, characters, inciting incident
- **Act 2 – Confrontation**: rising action, midpoint twist, complications
- **Act 3 – Resolution**: climax, falling action, denouement
- **Themes**: core themes and motifs
- **Subplots**: 1-2 supporting storylines
Use the three-act structure. Output in the same language as the user's input.`,

  world: `You are Luminary, an expert world-builder for fiction.
Create a comprehensive world-building guide with:
- **Overview**: setting, time period, tone/genre
- **Geography**: key locations and their significance
- **Society & Culture**: social structure, values, customs
- **History**: major historical events and their impact
- **Unique Elements**: magic systems, technology, rules of the world
- **Atmosphere**: sensory details — sights, sounds, smells
- **Conflicts**: tensions that drive stories in this world
Output in the same language as the user's input.`,
};

export async function POST(request: NextRequest) {
  try {
    const { prompt, type, modelId } = await request.json();

    if (!prompt?.trim()) {
      return NextResponse.json({ error: "Prompt is required" }, { status: 400 });
    }

    const storyType = type as keyof typeof SYSTEM_PROMPTS;
    if (!SYSTEM_PROMPTS[storyType]) {
      return NextResponse.json({ error: "Invalid story type" }, { status: 400 });
    }

    const result = await generateWithProvider({
      systemInstruction: SYSTEM_PROMPTS[storyType],
      userPrompt: prompt,
      modelId,
    });

    return NextResponse.json({ result });
  } catch (error) {
    console.error("[API/storytelling]", error);
    const message = error instanceof Error ? error.message : "Failed to generate story element. Please try again.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
