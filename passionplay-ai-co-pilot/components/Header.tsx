
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="bg-brand-surface/50 backdrop-blur-sm border-b border-brand-border sticky top-0 z-10">
      <div className="container mx-auto px-4 py-4 flex items-center justify-center">
        <div className="text-center">
           <h1 className="text-3xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-brand-primary to-brand-secondary">
            PassionPlay
          </h1>
          <p className="text-sm text-brand-text-secondary mt-1">AI Communication Co-Pilot</p>
        </div>
      </div>
    </header>
  );
};

export default Header;
