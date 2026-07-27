import { NextRequest, NextResponse } from "next/server";
import { generateWithProvider } from "@/lib/ai-provider";

export async function POST(request: NextRequest) {
  try {
    const { prompt, category = "lore", modelId } = await request.json();

    if (!prompt?.trim()) {
      return NextResponse.json({ error: "Prompt is required" }, { status: 400 });
    }

    const categoryInstructions: Record<string, string> = {
      lore: `Build a rich Game World Lore document. Include:
- World name and core concept (1-2 sentences)
- History and founding myth (brief but evocative)
- 3 major factions or groups with distinct motivations
- Geography highlights (3-4 key locations with atmosphere)
- Magic system, technology, or unique world rules
- Current conflict or tension driving the world's story
- 3 intriguing mysteries players can uncover
Make it feel alive, layered, and full of stories waiting to be told.`,
      npc: `Create a detailed NPC Character Sheet. Include:
- Full name, age, and role in the world
- Physical description (distinctive features, outfit, mannerisms)
- Personality traits (3 positive, 2 flaws)
- Backstory (formative event and what drives them now)
- Relationship to the player (neutral/ally/antagonist and why)
- What they want, what they fear, and what they're hiding
- 5 sample dialogue lines in their unique voice
- Special ability or knowledge they can offer/withhold`,
      quest: `Design a compelling Quest. Include:
- Quest title and one-line hook
- Background story (why this quest matters)
- Quest giver and their motivation
- 4 objectives in sequence (with twists and reveals)
- Key locations visited and their atmosphere
- 2-3 optional side objectives for thorough players
- Final encounter or resolution choices (at least 2 paths)
- Rewards and narrative consequences
- Hidden lore or secret that rewards exploration`,
      asset: `Write a detailed Visual Asset Description for game art direction. Include:
- Object/asset name and category
- Visual description (shape, material, color palette, size)
- Artistic style notes (realistic, stylized, pixel art, painterly, etc.)
- Texture and surface details
- Lighting behavior (how it looks in different conditions)
- Symbolic meaning or narrative significance
- 3 Midjourney-style prompts to generate this asset with AI
- Reference inspirations (real-world or fictional)`,
      concept: `Design a complete New Game Concept document. Include:
- Game title and tagline
- Core gameplay loop (30-second description)
- Genre and target platform
- Unique mechanic that hasn't been done before
- Main character and player motivation
- World premise (1 paragraph)
- Progression system (how players grow)
- Emotional arc (how the player should feel from start to finish)
- Monetization or scope notes (indie/AA/AAA direction)
- 3 comparable games and what makes this different`,
    };

    const systemInstruction = `You are Luminary, an expert AI creative partner for game design, virtual worlds, and immersive media.
You think like a game designer, world-builder, and interactive storyteller combined.
Your output should be specific, evocative, and immediately useful for a game developer or creative team.
${categoryInstructions[category] ?? categoryInstructions.lore}
Output in the same language as the user's input.`;

    const userPrompt = `Game/world concept: ${prompt}`;

    const result = await generateWithProvider({ systemInstruction, userPrompt, modelId });

    return NextResponse.json({ result });
  } catch (error) {
    console.error("[API/games-virtual-worlds]", error);
    const message =
      error instanceof Error ? error.message : "Failed to generate game content.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
