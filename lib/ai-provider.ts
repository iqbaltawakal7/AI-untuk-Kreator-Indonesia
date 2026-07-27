/**
 * Unified AI provider for Luminary.
 * Supports: Google Gemini, OpenAI (GPT), Anthropic (Claude), Ollama (localhost)
 *
 * Each provider is only instantiated when a key is present, so the app
 * degrades gracefully if some keys are missing.
 */

// ─── Provider & model catalogue ──────────────────────────────────────────────

export type AIProvider = "gemini" | "openai" | "claude" | "ollama";

export interface AIModel {
  id: string;             // internal id sent in requests
  provider: AIProvider;
  label: string;          // display name shown in UI
  description: string;
  contextWindow: string;  // friendly note for users
  tier: "lite" | "standard" | "pro" | "max"; // used for badge colour
}

export const AI_MODELS: AIModel[] = [
  // ── Google Gemini — terendah → terbaik ──────────────────────────
  {
    id: "gemini-flash-lite-latest",
    provider: "gemini",
    label: "Gemini Flash Lite",
    description: "Paling ringan & paling hemat — cocok untuk draft cepat",
    contextWindow: "1M tokens",
    tier: "lite",
  },
  {
    id: "gemini-3.1-flash-lite",
    provider: "gemini",
    label: "Gemini 3.1 Flash Lite",
    description: "Versi ringan Flash 3.1 — hemat & tetap pintar",
    contextWindow: "1M tokens",
    tier: "lite",
  },
  {
    id: "gemini-3.5-flash-lite",
    provider: "gemini",
    label: "Gemini 3.5 Flash Lite",
    description: "Flash Lite terbaru — ringkas & responsif",
    contextWindow: "1M tokens",
    tier: "standard",
  },
  {
    id: "gemini-3-flash-preview",
    provider: "gemini",
    label: "Gemini 3 Flash",
    description: "Generasi ke-3 — cepat & cerdas untuk kreasi harian",
    contextWindow: "1M tokens",
    tier: "standard",
  },
  {
    id: "gemini-3.5-flash",
    provider: "gemini",
    label: "Gemini 3.5 Flash",
    description: "Flash terbaru — seimbang kecepatan & kualitas tinggi",
    contextWindow: "1M tokens",
    tier: "pro",
  },
  {
    id: "gemini-3.6-flash",
    provider: "gemini",
    label: "Gemini 3.6 Flash",
    description: "Flash paling baru — performa terbaik di kelas Flash",
    contextWindow: "1M tokens",
    tier: "pro",
  },
  {
    id: "gemini-flash-latest",
    provider: "gemini",
    label: "Gemini Flash Latest",
    description: "Selalu pakai versi Flash terbaru yang tersedia",
    contextWindow: "1M tokens",
    tier: "max",
  },

  // ── OpenAI GPT — terendah → terbaik ─────────────────────────────
  {
    id: "gpt-3.5-turbo",
    provider: "openai",
    label: "GPT-3.5 Turbo",
    description: "Model paling ringan dari OpenAI — sangat cepat & hemat",
    contextWindow: "16K tokens",
    tier: "lite",
  },
  {
    id: "gpt-4o-mini",
    provider: "openai",
    label: "GPT-4o Mini",
    description: "Cepat & hemat dengan kualitas GPT-4 level",
    contextWindow: "128K tokens",
    tier: "standard",
  },
  {
    id: "gpt-4-turbo",
    provider: "openai",
    label: "GPT-4 Turbo",
    description: "Kuat & detail — baik untuk konten panjang & kompleks",
    contextWindow: "128K tokens",
    tier: "pro",
  },
  {
    id: "gpt-4o",
    provider: "openai",
    label: "GPT-4o",
    description: "Model multimodal flagship — teks berkualitas sangat tinggi",
    contextWindow: "128K tokens",
    tier: "pro",
  },
  {
    id: "gpt-4.5-preview",
    provider: "openai",
    label: "GPT-4.5 Preview",
    description: "Pratinjau generasi berikutnya — kreativitas & pemahaman terbaik",
    contextWindow: "128K tokens",
    tier: "max",
  },
  {
    id: "o3-mini",
    provider: "openai",
    label: "o3-mini",
    description: "Model reasoning kompak — kuat untuk penalaran & struktur teks",
    contextWindow: "200K tokens",
    tier: "pro",
  },
  {
    id: "o3",
    provider: "openai",
    label: "o3",
    description: "Model reasoning terkuat OpenAI — hasil paling akurat & mendalam",
    contextWindow: "200K tokens",
    tier: "max",
  },

  // ── Anthropic Claude — terendah → terbaik ───────────────────────
  {
    id: "claude-3-haiku-20240307",
    provider: "claude",
    label: "Claude 3 Haiku",
    description: "Paling ringan & cepat dari keluarga Claude 3",
    contextWindow: "200K tokens",
    tier: "lite",
  },
  {
    id: "claude-3-sonnet-20240229",
    provider: "claude",
    label: "Claude 3 Sonnet",
    description: "Seimbang — baik untuk penulisan kreatif sehari-hari",
    contextWindow: "200K tokens",
    tier: "standard",
  },
  {
    id: "claude-3-opus-20240229",
    provider: "claude",
    label: "Claude 3 Opus",
    description: "Model Claude terkuat generasi pertama — analisis mendalam",
    contextWindow: "200K tokens",
    tier: "pro",
  },
  {
    id: "claude-3-5-haiku-20241022",
    provider: "claude",
    label: "Claude 3.5 Haiku",
    description: "Haiku generasi terbaru — lebih cepat & pintar dari Haiku 3",
    contextWindow: "200K tokens",
    tier: "standard",
  },
  {
    id: "claude-3-5-sonnet-20241022",
    provider: "claude",
    label: "Claude 3.5 Sonnet",
    description: "Pilihan terpopuler — penulisan kreatif berkualitas tinggi",
    contextWindow: "200K tokens",
    tier: "pro",
  },
  {
    id: "claude-3-7-sonnet-20250219",
    provider: "claude",
    label: "Claude 3.7 Sonnet",
    description: "Sonnet terbaru dengan reasoning hybrid — nuansa teks terbaik",
    contextWindow: "200K tokens",
    tier: "pro",
  },
  {
    id: "claude-opus-4-5",
    provider: "claude",
    label: "Claude Opus 4.5",
    description: "Model Claude paling powerful — kreativitas & analisis tingkat tertinggi",
    contextWindow: "200K tokens",
    tier: "max",
  },

  // ── Ollama (localhost) — model yang ter-install ──────────────
  {
    id: "ollama:granite3.3:8b",
    provider: "ollama",
    label: "Granite 3.3 8B",
    description: "IBM Granite lokal — reasoning & kreativitas, berjalan di komputermu",
    contextWindow: "131K tokens",
    tier: "standard",
  },
];

export const DEFAULT_MODEL_ID = "gemini-3.5-flash";

export function getModelById(id: string): AIModel {
  return AI_MODELS.find((m) => m.id === id) ?? AI_MODELS[0];
}

// ─── Generation helpers ───────────────────────────────────────────────────────

export interface GenerateOptions {
  systemInstruction: string;
  userPrompt: string;
  modelId?: string;
}

/**
 * Main entry-point. Routes to the correct provider based on the model's `provider` field.
 */
export async function generateWithProvider(opts: GenerateOptions): Promise<string> {
  const modelId = opts.modelId ?? DEFAULT_MODEL_ID;
  const model = getModelById(modelId);

  switch (model.provider) {
    case "gemini":
      return _generateGemini(opts.systemInstruction, opts.userPrompt, model.id);
    case "openai":
      return _generateOpenAI(opts.systemInstruction, opts.userPrompt, model.id);
    case "claude":
      return _generateClaude(opts.systemInstruction, opts.userPrompt, model.id);
    case "ollama":
      return _generateOllama(opts.systemInstruction, opts.userPrompt, model.id);
    default:
      throw new Error(`Unknown provider: ${model.provider}`);
  }
}

// ─── Gemini ───────────────────────────────────────────────────────────────────

async function _generateGemini(
  systemInstruction: string,
  userPrompt: string,
  modelName: string
): Promise<string> {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) throw new Error("GEMINI_API_KEY is not set.");

  const { GoogleGenerativeAI, HarmCategory, HarmBlockThreshold } = await import(
    "@google/generative-ai"
  );

  const genAI = new GoogleGenerativeAI(apiKey);

  const safetySettings = [
    { category: HarmCategory.HARM_CATEGORY_HARASSMENT,        threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE },
    { category: HarmCategory.HARM_CATEGORY_HATE_SPEECH,       threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE },
    { category: HarmCategory.HARM_CATEGORY_SEXUALLY_EXPLICIT, threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE },
    { category: HarmCategory.HARM_CATEGORY_DANGEROUS_CONTENT, threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE },
  ];

  const model = genAI.getGenerativeModel({
    model: modelName,
    safetySettings,
    systemInstruction,
  });

  const result = await model.generateContent(userPrompt);
  return result.response.text();
}

// ─── OpenAI ───────────────────────────────────────────────────────────────────

async function _generateOpenAI(
  systemInstruction: string,
  userPrompt: string,
  modelName: string
): Promise<string> {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) throw new Error("OPENAI_API_KEY is not set. Add it to your .env.local file.");

  const { default: OpenAI } = await import("openai");

  const client = new OpenAI({ apiKey });

  try {
    const response = await client.chat.completions.create({
      model: modelName,
      messages: [
        { role: "system", content: systemInstruction },
        { role: "user",   content: userPrompt },
      ],
      max_tokens: 2048,
    });

    const text = response.choices[0]?.message?.content;
    if (!text) throw new Error("OpenAI returned an empty response.");
    return text;
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    if (msg.includes("insufficient_quota") || msg.includes("exceeded your current quota")) {
      throw new Error("GPT: Kuota OpenAI habis. Silakan isi ulang kredit di platform.openai.com.");
    }
    if (msg.includes("401") || msg.includes("Incorrect API key")) {
      throw new Error("GPT: API key OpenAI tidak valid. Periksa kembali OPENAI_API_KEY di .env.local.");
    }
    throw err;
  }
}

// ─── Claude ───────────────────────────────────────────────────────────────────

async function _generateClaude(
  systemInstruction: string,
  userPrompt: string,
  modelName: string
): Promise<string> {
  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) throw new Error("ANTHROPIC_API_KEY is not set. Add it to your .env.local file.");

  const Anthropic = (await import("@anthropic-ai/sdk")).default;

  const client = new Anthropic({ apiKey });

  try {
    const response = await client.messages.create({
      model: modelName,
      max_tokens: 2048,
      system: systemInstruction,
      messages: [{ role: "user", content: userPrompt }],
    });

    const block = response.content[0];
    if (!block || block.type !== "text") throw new Error("Claude returned an empty response.");
    return block.text;
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    if (msg.includes("credit balance is too low") || msg.includes("insufficient")) {
      throw new Error("Claude: Kredit Anthropic habis. Silakan isi ulang kredit di console.anthropic.com.");
    }
    if (msg.includes("401") || msg.includes("authentication_error") || msg.includes("invalid x-api-key")) {
      throw new Error("Claude: API key Anthropic tidak valid. Periksa kembali ANTHROPIC_API_KEY di .env.local.");
    }
    throw err;
  }
}

// ─── Ollama (localhost) ───────────────────────────────────────────────────────

async function _generateOllama(
  systemInstruction: string,
  userPrompt: string,
  modelId: string
): Promise<string> {
  // Strip the "ollama:" prefix to get the actual Ollama model name
  const ollamaModel = modelId.replace(/^ollama:/, "");

  // Allow override via env — defaults to standard Ollama port
  const baseUrl = process.env.OLLAMA_BASE_URL ?? "http://localhost:11434";

  const res = await fetch(`${baseUrl}/api/chat`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      model: ollamaModel,
      stream: false,
      messages: [
        { role: "system", content: systemInstruction },
        { role: "user",   content: userPrompt },
      ],
    }),
  });

  if (!res.ok) {
    const err = await res.text().catch(() => res.statusText);
    throw new Error(`Ollama error (${res.status}): ${err}`);
  }

  const data = (await res.json()) as { message?: { content?: string } };
  const text = data?.message?.content;
  if (!text) throw new Error("Ollama returned an empty response.");
  return text;
}
