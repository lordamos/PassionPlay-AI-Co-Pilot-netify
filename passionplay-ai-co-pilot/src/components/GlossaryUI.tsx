import React, { useState, useCallback } from 'react';
import { generateGlossaryDefinition } from '../services/apiService';
import Spinner from './Spinner';

const GlossaryUI: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<{ term: string, definition: string } | null>(null);

  const isSearchDisabled = isLoading || !searchTerm.trim();

  const handleSearch = useCallback(async () => {
    if (isSearchDisabled) return;

    setIsLoading(true);
    setError(null);
    setResult(null);

    try {
      const definition = await generateGlossaryDefinition(searchTerm);
      setResult({ term: searchTerm, definition });
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'Failed to generate definition. Please try again later.');
    } finally {
      setIsLoading(false);
    }
  }, [searchTerm, isSearchDisabled]);

  return (
    <div className="bg-brand-surface p-6 sm:p-8 rounded-xl shadow-2xl border border-brand-border/50">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-brand-primary">Glossary & Etiquette Guide</h2>
        <p className="text-brand-text-secondary mt-2 text-sm max-w-2xl mx-auto">
          Your AI-powered dictionary for lifestyle terms and slang.
        </p>
      </div>

      <div className="flex flex-col sm:flex-row gap-2 mb-8">
        <input
          type="text"
          placeholder="e.g., 'Soft Swap', 'ENM', 'Vixen'..."
          className="flex-grow w-full p-3 bg-brand-background border border-brand-border rounded-lg focus:ring-2 focus:ring-brand-primary focus:border-brand-primary transition"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
        />
        <button
          onClick={handleSearch}
          disabled={isSearchDisabled}
          className="w-full sm:w-auto bg-brand-primary text-white font-bold py-3 px-8 rounded-lg transform hover:bg-brand-primary-hover transition-transform duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
        >
          {isLoading ? <Spinner className="h-6 w-6 text-white" /> : 'Define'}
        </button>
      </div>

      <div className="min-h-[200px] flex justify-center items-center p-4 bg-brand-background rounded-lg border border-brand-border">
        {isLoading ? (
          <Spinner className="h-10 w-10 text-brand-primary" />
        ) : error ? (
          <p className="text-red-400 text-center">{error}</p>
        ) : result ? (
          <div className="text-left w-full">
            <h3 className="text-xl font-bold text-brand-primary mb-2 capitalize">{result.term}</h3>
            <p className="text-brand-text-primary whitespace-pre-wrap">{result.definition}</p>
          </div>
        ) : (
          <p className="text-center text-brand-text-secondary">
            Enter a term above to see its definition here.
          </p>
        )}
      </div>
    </div>
  );
};

export default GlossaryUI;