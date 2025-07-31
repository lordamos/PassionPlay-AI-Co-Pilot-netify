import React from 'react';

interface GlossaryItemProps {
  term: string;
  definition: string;
  isOpen: boolean;
  onClick: () => void;
}

const GlossaryItem: React.FC<GlossaryItemProps> = ({ term, definition, isOpen, onClick }) => {
  return (
    <div className="border-b border-brand-border/50">
      <button
        onClick={onClick}
        className="w-full flex justify-between items-center text-left py-4 px-2 hover:bg-brand-border/30 transition-colors duration-200"
        aria-expanded={isOpen}
      >
        <span className="text-lg font-semibold text-brand-text-primary">{term}</span>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className={`h-6 w-6 text-brand-text-secondary transform transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      <div
        className={`grid transition-all duration-500 ease-in-out ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}
      >
        <div className="overflow-hidden">
          <div className="pt-1 pb-4 px-2">
            <p className="text-brand-text-secondary whitespace-pre-wrap">{definition}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GlossaryItem;
