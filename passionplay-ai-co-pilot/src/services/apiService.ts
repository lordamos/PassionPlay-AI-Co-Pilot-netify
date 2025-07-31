import { CoPilotMode, Tone } from '../types';

const API_ENDPOINT = '/api/gemini';

interface AiRequestPayload {
  mode: CoPilotMode;
  userInput: string;
  userGoal?: string;
  tone?: Tone;
}

const handleApiResponse = async (response: Response) => {
  if (!response.ok) {
    const errorData = await response.json().catch(() => ({ message: 'An unknown error occurred.' }));
    throw new Error(errorData.message || `Request failed with status ${response.status}`);
  }
  return response.json();
}

export const generateAiResponse = async (payload: AiRequestPayload): Promise<string[]> => {
  const response = await fetch(API_ENDPOINT, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  });
  
  const data = await handleApiResponse(response);
  return data.suggestions;
};

export const generateGlossaryDefinition = async (term: string): Promise<string> => {
   const response = await fetch(API_ENDPOINT, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      mode: CoPilotMode.Glossary,
      userInput: term,
    }),
  });

  const data = await handleApiResponse(response);
  return data.definition;
};
