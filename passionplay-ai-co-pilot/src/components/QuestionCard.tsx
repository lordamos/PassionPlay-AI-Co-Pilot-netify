import React, { useState, useCallback } from 'react';

const QuestionCard: React.FC<{ question: string }> = ({ question }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = useCallback(() => {
    navigator.clipboard.writeText(question);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }, [question]);

  return (
    <div className="bg-brand-surface p-4 rounded-lg border border-brand-border transition-all duration-300 transform hover:-translate-y-1 hover:shadow-xl hover:shadow-brand-primary/10 hover:border-brand-primary/50 flex justify-between items-center">
      <p className="text-brand-text-primary flex-grow pr-4">{question}</p>
      <button
        onClick={handleCopy}
        className="flex-shrink-0 px-3 py-1 text-xs font-semibold rounded-md transition-colors duration-200 flex items-center space-x-2 bg-brand-border hover:bg-brand-primary"
        aria-label="Copy question"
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
  );
};

export default QuestionCard;