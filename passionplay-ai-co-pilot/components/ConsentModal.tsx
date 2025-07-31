
import React, { useState } from 'react';

const PartnerButton: React.FC<{ consented: boolean; onClick: () => void; label: string }> = ({ consented, onClick, label }) => (
    <button
      onClick={onClick}
      className={`w-full py-4 text-lg font-bold rounded-lg transition-all duration-300 border-2 ${consented ? 'bg-brand-primary border-brand-primary text-white' : 'bg-brand-surface border-brand-border hover:border-brand-primary'}`}
    >
      {consented ? 'Consented ✔' : label}
    </button>
);

const ConsentModal: React.FC<{ onConsent: () => void; onDecline: () => void; }> = ({ onConsent, onDecline }) => {
  const [partner1, setPartner1] = useState(false);
  const [partner2, setPartner2] = useState(false);

  const handleConsent = () => {
    if (partner1 && partner2) {
      onConsent();
    }
  };

  return (
    <div className="fixed inset-0 bg-brand-background/90 backdrop-blur-sm z-50 flex justify-center items-center p-4">
      <div className="w-full max-w-md bg-brand-surface rounded-2xl p-8 shadow-2xl border border-brand-border text-center">
        <h2 className="text-2xl font-bold text-brand-primary mb-2">Mutual Consent Check</h2>
        <p className="text-brand-text-secondary mb-6">Before this dare is revealed, both partners must consent to participate.</p>
        <div className="space-y-4 mb-6">
          <PartnerButton consented={partner1} onClick={() => setPartner1(!partner1)} label="Partner 1 Consents" />
          <PartnerButton consented={partner2} onClick={() => setPartner2(!partner2)} label="Partner 2 Consents" />
        </div>
        <div className="space-y-3">
            <button
              onClick={handleConsent}
              disabled={!partner1 || !partner2}
              className="w-full bg-gradient-to-r from-brand-primary to-brand-secondary text-white font-bold py-3 px-8 rounded-full transition-transform duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Reveal Dare
            </button>
            <button
              onClick={onDecline}
              className="w-full bg-transparent text-brand-text-secondary font-semibold py-2 px-8 rounded-full hover:bg-brand-border/50 transition-colors"
            >
              Maybe Later...
            </button>
        </div>
      </div>
    </div>
  );
};

export default ConsentModal;
