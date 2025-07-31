import { GoogleGenAI, Type } from "@google/genai";
import { CoPilotMode, Tone } from '../types';
import { SYSTEM_INSTRUCTION, OUTREACH_PROMPT_TEMPLATE, RESPONSE_PROMPT_TEMPLATE, BOUNDARY_PROMPT_TEMPLATE, EMERGENCY_PROMPT_TEMPLATE, GLOSSARY_PROMPT_TEMPLATE, GLOSSARY_SYSTEM_INSTRUCTION } from '../constants';

// This check is to prevent crashing in environments where process.env is not defined.
const apiKey = typeof process !== 'undefined' && process.env && process.env.API_KEY
  ? process.env.API_KEY
  : "";

if (!apiKey) {
  console.warn("API_KEY environment variable not set. Gemini API calls will fail.");
}

const ai = new GoogleGenAI({ apiKey });

const responseSchema = {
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

export const generateAiResponse = async (
  mode: CoPilotMode,
  tone: Tone,
  userInput: string,
  userGoal: string = ''
): Promise<string[]> => {
  if (!apiKey) {
    throw new Error("API key is not configured.");
  }
  
  let prompt;
  switch (mode) {
    case CoPilotMode.Outreach:
      prompt = OUTREACH_PROMPT_TEMPLATE(tone, userInput);
      break;
    case CoPilotMode.Response:
      prompt = RESPONSE_PROMPT_TEMPLATE(tone, userGoal, userInput);
      break;
    case CoPilotMode.Boundary:
      prompt = BOUNDARY_PROMPT_TEMPLATE(tone, userInput);
      break;
    case CoPilotMode.EmergencyStarter:
      // In this mode, `userGoal` is the scenario and `userInput` is the optional context.
      prompt = EMERGENCY_PROMPT_TEMPLATE(userGoal, userInput);
      break;
    default:
      throw new Error(`Unsupported AI mode: ${mode}`);
  }

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        responseMimeType: "application/json",
        responseSchema: responseSchema,
        temperature: mode === CoPilotMode.EmergencyStarter ? 0.7 : 0.8,
        topP: 0.9,
      }
    });

    const jsonString = response.text.trim();
    
    // The Gemini API with responseSchema should return valid JSON.
    // We parse it to extract the suggestions array.
    const parsed = JSON.parse(jsonString);

    if (parsed && Array.isArray(parsed.suggestions)) {
      return parsed.suggestions.map((item: { suggestion: string }) => item.suggestion);
    } else {
      console.error("Unexpected JSON structure received:", parsed);
      throw new Error("Received an unexpected format from the AI.");
    }

  } catch (error) {
    console.error('Gemini API call failed:', error);
    // Re-throw a more user-friendly error to be caught by the UI handler
    throw new Error('An error occurred while communicating with the AI. Please check the console for details.');
  }
};

export const generateGlossaryDefinition = async (term: string): Promise<string> => {
  if (!apiKey) {
    throw new Error("API key is not configured.");
  }
  if (!term || !term.trim()) {
    throw new Error("A term must be provided to get a definition.");
  }

  const prompt = GLOSSARY_PROMPT_TEMPLATE(term);
  
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        systemInstruction: GLOSSARY_SYSTEM_INSTRUCTION,
        temperature: 0.2, // Lower temperature for factual definitions
      }
    });

    return response.text;

  } catch (error) {
    console.error('Gemini API call for glossary failed:', error);
    throw new Error('An error occurred while communicating with the AI. Please check the console for details.');
  }
};