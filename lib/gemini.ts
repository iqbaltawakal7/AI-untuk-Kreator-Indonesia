import { GoogleGenerativeAI, HarmCategory, HarmBlockThreshold } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);

// Safety settings — balanced for creative use
const safetySettings = [
  {
    category: HarmCategory.HARM_CATEGORY_HARASSMENT,
    threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE,
  },
  {
    category: HarmCategory.HARM_CATEGORY_HATE_SPEECH,
    threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE,
  },
  {
    category: HarmCategory.HARM_CATEGORY_SEXUALLY_EXPLICIT,
    threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE,
  },
  {
    category: HarmCategory.HARM_CATEGORY_DANGEROUS_CONTENT,
    threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE,
  },
];

export function getGeminiModel(modelName = "gemini-1.5-flash") {
  return genAI.getGenerativeModel({
    model: modelName,
    safetySettings,
  });
}

/**
 * Generate text with a single prompt string.
 */
export async function generateText(
  prompt: string,
  modelName = "gemini-1.5-flash"
): Promise<string> {
  const model = getGeminiModel(modelName);
  const result = await model.generateContent(prompt);
  const response = result.response;
  return response.text();
}

/**
 * Generate text with a system instruction + user prompt.
 */
export async function generateWithSystem(
  systemInstruction: string,
  userPrompt: string,
  modelName = "gemini-1.5-flash"
): Promise<string> {
  const model = genAI.getGenerativeModel({
    model: modelName,
    safetySettings,
    systemInstruction,
  });
  const result = await model.generateContent(userPrompt);
  return result.response.text();
}
