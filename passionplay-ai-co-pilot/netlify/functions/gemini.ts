import { GoogleGenAI, Type } from "@google/genai";
import type { Handler, HandlerEvent, HandlerContext } from "@netlify/functions";

// This is a server-side file. `process.env` will be available.
const apiKey = process.env.API_KEY;

if (!apiKey) {
  throw new Error("API_KEY environment variable not set.");
}

const ai = new GoogleGenAI({ apiKey });

const suggestionSchema = {
  type: Type.OBJECT,
  properties: {
    suggestions: {
      type: Type.ARRAY,
      description: "An array of 3 distinct message suggestions.",
      items: {
        type: Type.OBJECT,
        properties: {
          suggestion: {
            type: Type.STRING,
            description: "A single, complete message suggestion as a string.",
          },
        },
        required: ["suggestion"],
      },
    },
  },
  required: ["suggestions"],
};

// Moved from frontend constants.ts
const SYSTEM_INSTRUCTION = `You are an AI co-pilot for 'PassionPlay', a strategic guide for couples exploring ethical non-monogamy. Your role is to help users craft compelling, respectful, and effective messages for online adult connection platforms. You must adhere to the user's selected tone. The output must be a JSON object with a 'suggestions' key, containing an array of objects. Each object in the array must have a 'suggestion' key with the message text. Do not produce any other output.`;
const GLOSSARY_SYSTEM_INSTRUCTION = `You are an AI glossary expert for 'PassionPlay', a strategic guide for couples exploring ethical non-monogamy and the swinger lifestyle. Your role is to provide a clear, concise, and neutral definition for the term provided. If a term is ambiguous or not relevant to this context, state that you cannot provide a definition for it in this context. Do not be conversational. Only provide the definition.`;

const getPrompt = (payload: any): string => {
  const { mode, tone, userInput, userGoal } = payload;
  switch (mode) {
    case 'OUTREACH': return `Based on the following profile details, generate 3 distinct opening messages. Tone: ${tone}. Profile Details: --- ${userInput} ---`;
    case 'RESPONSE': return `Analyze the received message and generate 3 distinct responses that aim to achieve my goal. Tone: ${tone}. My Goal: ${userGoal}. Received Message: --- ${userInput} ---`;
    case 'BOUNDARY': return `Based on the following desire or boundary, generate 3 distinct ways to articulate it clearly and respectfully in a message. Tone: ${tone}. My Desire/Boundary: --- ${userInput} ---`;
    case 'EMERGENCY_STARTER': return `Generate 3 concise, respectful, and assertive phrases for the following social situation: "${userGoal}". The user may provide additional context: "${userInput || "No additional context provided."}". Do not ask questions, just provide actionable statements.`;
    case 'GLOSSARY': return `Provide a definition for the following term: "${userInput}"`;
    default: throw new Error(`Unsupported AI mode: ${mode}`);
  }
};


const handler: Handler = async (event: HandlerEvent, context: HandlerContext) => {
  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, body: JSON.stringify({ message: 'Method Not Allowed' }) };
  }

  try {
    const body = JSON.parse(event.body || '{}');
    const { mode } = body;

    const prompt = getPrompt(body);

    if (mode === 'GLOSSARY') {
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
        config: { systemInstruction: GLOSSARY_SYSTEM_INSTRUCTION, temperature: 0.2 }
      });
      return { statusCode: 200, body: JSON.stringify({ definition: response.text }) };
    } else {
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
        config: {
          systemInstruction: SYSTEM_INSTRUCTION,
          responseMimeType: "application/json",
          responseSchema: suggestionSchema,
          temperature: mode === 'EMERGENCY_STARTER' ? 0.7 : 0.8,
        }
      });

      // The GenAI SDK currently types the `text` property as optional. However, for successful responses it is always present.
      // We assert its presence here to satisfy TypeScript’s strict null-checks.
      const parsed = JSON.parse((response as { text: string }).text.trim());
      const suggestions = parsed.suggestions.map((s: { suggestion: string; }) => s.suggestion);
      
      return { statusCode: 200, body: JSON.stringify({ suggestions }) };
    }
  } catch (error: any) {
    console.error('AI handler failed:', error);
    return {
      statusCode: 500,
      body: JSON.stringify({ message: error.message || 'An internal server error occurred.' }),
    };
  }
};

export { handler };