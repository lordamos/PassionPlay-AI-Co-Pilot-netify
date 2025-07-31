import React, { useState, useCallback } from 'react';
import { CoPilotMode, Tone, Suggestion } from '../types';
import { TONES } from '../constants';
import { generateAiResponse } from '../services/geminiService';
import Spinner from './Spinner';
import SuggestionCard from './SuggestionCard';

interface CoPilotUIProps {
  mode: CoPilotMode;
  title: string;
  description: string;
  inputLabel: string;
  goalLabel: string | null;
  placeholder: string;
}

const CoPilotUI: React.FC<CoPilotUIProps> = ({ mode, title, description, inputLabel, goalLabel, placeholder }) => {
  const [userInput, setUserInput] = useState('');
  const [userGoal, setUserGoal] = useState('');
  const [selectedTone, setSelectedTone] = useState<Tone>(Tone.Playful);
  const [suggestions, setSuggestions] = useState<Suggestion[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = useCallback(async () => {
    if (!userInput) {
      setError('Please provide some input before generating suggestions.');
      return;
    }
    if (mode === CoPilotMode.Response && !userGoal) {
      setError('Please specify your goal for the conversation.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setSuggestions([]);

    try {
      const response = await generateAiResponse(mode, selectedTone, userInput, userGoal);
      const suggestionsWithIds = response.map((text, index) => ({ id: `${Date.now()}-${index}`, text }));
      setSuggestions(suggestionsWithIds);
    } catch (err) {
      console.error(err);
      setError('Failed to generate suggestions. The model may be unavailable. Please try again later.');
    } finally {
      setIsLoading(false);
    }
  }, [userInput, userGoal, selectedTone, mode]);

  return (
    <div className="bg-brand-surface p-6 sm:p-8 rounded-xl shadow-2xl border border-brand-border/50">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-brand-primary">{title}</h2>
        <p className="text-brand-text-secondary mt-2 text-sm max-w-2xl mx-auto">{description}</p>
      </div>
      
      <div className="space-y-6">
        <div>
          <label htmlFor="userInput" className="block text-sm font-medium text-brand-text-secondary mb-2">{inputLabel}</label>
          <textarea
            id="userInput"
            rows={8}
            className="w-full p-3 bg-brand-background border border-brand-border rounded-lg focus:ring-2 focus:ring-brand-primary focus:border-brand-primary transition"
            placeholder={placeholder}
            value={userInput}
            onChange={(e) => setUserInput(e.target.value)}
          />
        </div>

        {goalLabel && (
          <div>
            <label htmlFor="userGoal" className="block text-sm font-medium text-brand-text-secondary mb-2">{goalLabel}</label>
            <input
              id="userGoal"
              type="text"
              className="w-full p-3 bg-brand-background border border-brand-border rounded-lg focus:ring-2 focus:ring-brand-primary focus:border-brand-primary transition"
              placeholder="e.g., 'To suggest a casual drink to see if we vibe.'"
              value={userGoal}
              onChange={(e) => setUserGoal(e.target.value)}
            />
          </div>
        )}

        <div>
          <label className="block text-sm font-medium text-brand-text-secondary mb-3">Select a Tone</label>
          <div className="flex flex-wrap gap-2">
            {TONES.map(tone => (
              <button
                key={tone}
                onClick={() => setSelectedTone(tone)}
                className={`px-4 py-2 text-sm font-semibold rounded-full transition-all duration-200 border-2 
                  ${selectedTone === tone ? 'bg-brand-primary border-brand-primary text-white' : 'bg-transparent border-brand-border hover:border-brand-primary/70 text-brand-text-secondary'}`}
              >
                {tone}
              </button>
            ))}
          </div>
        </div>

        <div className="text-center pt-4">
          <button
            onClick={handleGenerate}
            disabled={isLoading}
            className="w-full sm:w-auto bg-gradient-to-r from-brand-primary to-brand-secondary text-white font-bold py-3 px-12 rounded-full transform hover:scale-105 transition-transform duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center mx-auto"
          >
            {isLoading ? <Spinner /> : 'Generate Suggestions'}
          </button>
        </div>
      </div>
      
      {(error || suggestions.length > 0) && (
        <div className="mt-8 border-t border-brand-border pt-6">
          {error && <div className="text-red-400 bg-red-900/50 p-3 rounded-lg text-center">{error}</div>}
          {suggestions.length > 0 && (
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-center mb-4">Your AI-Crafted Suggestions</h3>
              {suggestions.map(s => (
                <SuggestionCard key={s.id} suggestion={s} />
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default CoPilotUI;