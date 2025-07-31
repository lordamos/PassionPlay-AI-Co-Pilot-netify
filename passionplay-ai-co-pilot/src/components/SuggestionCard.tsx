import React, { useState, useCallback } from 'react';
import { Suggestion } from '../types';

const SuggestionCard: React.FC<{ suggestion: Suggestion }> = ({ suggestion }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = useCallback(() => {
    navigator.clipboard.writeText(suggestion.text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }, [suggestion.text]);

  return (
    <div className="bg-brand-surface p-4 rounded-lg border border-brand-border transition-all duration-300 transform hover:-translate-y-1 hover:shadow-xl hover:shadow-brand-primary/10 hover:border-brand-primary/50">
      <p className="text-brand-text-primary whitespace-pre-wrap">{suggestion.text}</p>
      <div className="text-right mt-3">
        <button
          onClick={handleCopy}
          className="px-3 py-1 text-xs font-semibold rounded-md transition-colors duration-200 flex items-center space-x-2 bg-brand-border hover:bg-brand-primary"
        >
          {copied ? (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
            </svg>
          )}
          <span>{copied ? 'Copied!' : 'Copy'}</span>
        </button>
      </div>
    </div>
  );
};

export default SuggestionCard;