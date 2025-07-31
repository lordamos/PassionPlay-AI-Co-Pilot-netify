import React, { useState, useCallback } from 'react';
import { CoPilotMode, Tone, Suggestion } from '../types';
import { EMERGENCY_SCENARIOS } from '../constants';
import { generateAiResponse } from '../services/geminiService';
import Spinner from './Spinner';
import SuggestionCard from './SuggestionCard';

const EmergencyStarterUI: React.FC = () => {
  const [userContext, setUserContext] = useState('');
  const [selectedScenario, setSelectedScenario] = useState<string>(EMERGENCY_SCENARIOS[0]);
  const [suggestions, setSuggestions] = useState<Suggestion[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = useCallback(async () => {
    if (!selectedScenario) {
      setError('Please select a scenario.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setSuggestions([]);

    try {
      // The `tone` parameter is ignored by the service for this mode, but we pass a default.
      const response = await generateAiResponse(CoPilotMode.EmergencyStarter, Tone.Respectful, userContext, selectedScenario);
      const suggestionsWithIds = response.map((text, index) => ({ id: `${Date.now()}-${index}`, text }));
      setSuggestions(suggestionsWithIds);
    } catch (err) {
      console.error(err);
      setError('Failed to generate suggestions. The model may be unavailable. Please try again later.');
    } finally {
      setIsLoading(false);
    }
  }, [userContext, selectedScenario]);

  return (
    <div className="bg-brand-surface p-6 sm:p-8 rounded-xl shadow-2xl border border-brand-border/50">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-brand-primary">Emergency Conversation Starter</h2>
        <p className="text-brand-text-secondary mt-2 text-sm max-w-2xl mx-auto">Quickly generate respectful and assertive phrases for difficult social situations. Select a scenario and add optional context.</p>
      </div>
      
      <div className="space-y-6">
        <div>
          <label htmlFor="scenarioSelect" className="block text-sm font-medium text-brand-text-secondary mb-2">Select a Scenario</label>
          <select
            id="scenarioSelect"
            className="w-full p-3 bg-brand-background border border-brand-border rounded-lg focus:ring-2 focus:ring-brand-primary focus:border-brand-primary transition"
            value={selectedScenario}
            onChange={(e) => setSelectedScenario(e.target.value)}
          >
            {EMERGENCY_SCENARIOS.map(scenario => (
              <option key={scenario} value={scenario}>{scenario}</option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="userContext" className="block text-sm font-medium text-brand-text-secondary mb-2">Add Optional Context</label>
          <textarea
            id="userContext"
            rows={4}
            className="w-full p-3 bg-brand-background border border-brand-border rounded-lg focus:ring-2 focus:ring-brand-primary focus:border-brand-primary transition"
            placeholder="e.g., 'They keep asking for my phone number after I've already said no.'"
            value={userContext}
            onChange={(e) => setUserContext(e.target.value)}
          />
        </div>
        
        <div className="text-center pt-4">
          <button
            onClick={handleGenerate}
            disabled={isLoading}
            className="w-full sm:w-auto bg-gradient-to-r from-brand-primary to-brand-secondary text-white font-bold py-3 px-12 rounded-full transform hover:scale-105 transition-transform duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center mx-auto"
          >
            {isLoading ? <Spinner /> : 'Generate Phrases'}
          </button>
        </div>
      </div>
      
      {(error || suggestions.length > 0) && (
        <div className="mt-8 border-t border-brand-border pt-6">
          {error && <div className="text-red-400 bg-red-900/50 p-3 rounded-lg text-center">{error}</div>}
          {suggestions.length > 0 && (
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-center mb-4">Your AI-Generated Phrases</h3>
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

export default EmergencyStarterUI;