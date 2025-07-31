import React, { useState, useCallback } from 'react';
import { CardContent, TruthOrDarePack } from '../types';
import { DARE_PACKS } from '../constants';
import GameCard from './GameCard';
import ConsentModal from './ConsentModal';

const MAX_PASSES = 3;

const TruthOrDareUI: React.FC = () => {
  const [selectedPack, setSelectedPack] = useState<TruthOrDarePack | null>(null);
  const [currentCard, setCurrentCard] = useState<CardContent | null>(null);
  const [passesLeft, setPassesLeft] = useState(MAX_PASSES);
  const [isConsentModalVisible, setConsentModalVisible] = useState(false);

  const [availableTruths, setAvailableTruths] = useState<string[]>([]);
  const [availableDares, setAvailableDares] = useState<string[]>([]);

  const resetGameForPack = useCallback((pack: TruthOrDarePack) => {
    setPassesLeft(MAX_PASSES);
    setCurrentCard(null);
    setConsentModalVisible(false);
    setAvailableTruths([...pack.truths]);
    setAvailableDares([...pack.dares]);
  }, []);

  const handleSelectPack = (pack: TruthOrDarePack) => {
    setSelectedPack(pack);
    resetGameForPack(pack);
  };

  const getRandomItem = useCallback(<T,>(items: T[], setItems: React.Dispatch<React.SetStateAction<T[]>>): T | null => {
    if (items.length === 0) return null;
    const index = Math.floor(Math.random() * items.length);
    const item = items[index];
    setItems(items.filter((_, i) => i !== index));
    return item;
  }, []);

  const resetGame = useCallback(() => {
    if (selectedPack) {
      resetGameForPack(selectedPack);
    }
  }, [selectedPack, resetGameForPack]);

  const drawCard = useCallback((type: 'Truth' | 'Dare') => {
    if (type === 'Truth') {
      const text = getRandomItem(availableTruths, setAvailableTruths);
      if (text) {
        setCurrentCard({ type, text });
      } else {
        alert("You've explored all the truths in this pack! The game will reset.");
        resetGame();
      }
    } else { // Dare
      if (availableDares.length > 0) {
        setConsentModalVisible(true);
      } else {
        alert("You've explored all the dares in this pack! The game will reset.");
        resetGame();
      }
    }
  }, [availableTruths, availableDares, getRandomItem, resetGame]);

  const handleConsentSuccess = useCallback(() => {
    const text = getRandomItem(availableDares, setAvailableDares);
    if (text) setCurrentCard({ type: 'Dare', text });
    setConsentModalVisible(false);
  }, [availableDares, getRandomItem]);

  const handlePass = useCallback(() => {
    if (passesLeft > 0) {
      setPassesLeft(p => p - 1);
      setCurrentCard(null);
      setConsentModalVisible(false);
    }
  }, [passesLeft]);

  const handleChangePack = () => {
    setSelectedPack(null);
  }

  if (!selectedPack) {
    return (
      <div className="bg-brand-surface p-6 sm:p-8 rounded-xl shadow-2xl border border-brand-border/50">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-brand-primary">Intimate Explorations: Truth or Dare</h2>
          <p className="text-brand-text-secondary mt-2">Select a pack to begin your journey.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {DARE_PACKS.map(pack => (
            <div key={pack.id} className="bg-brand-background border border-brand-border rounded-lg p-6 flex flex-col text-center hover:border-brand-primary transition-all duration-300 transform hover:scale-105">
              <h3 className="text-xl font-bold text-brand-primary mb-2">{pack.name}</h3>
              <p className="text-brand-text-secondary text-sm flex-grow mb-6">{pack.description}</p>
              <button onClick={() => handleSelectPack(pack)} className="mt-auto w-full bg-brand-primary text-white font-bold py-2 px-6 rounded-full hover:bg-brand-primary-hover transition-colors">
                Play Now
              </button>
            </div>
          ))}
        </div>
      </div>
    );
  }

  const GameControls: React.FC = () => (
    <div className="text-center">
      <div className="flex flex-col sm:flex-row gap-4 justify-center mb-6">
        <button
          onClick={() => drawCard('Truth')}
          className="bg-brand-secondary text-gray-900 font-bold py-4 px-10 rounded-full transform hover:scale-105 transition-transform duration-300 shadow-lg"
        >
          Draw a Truth
        </button>
        <button
          onClick={() => drawCard('Dare')}
          className="bg-brand-primary text-white font-bold py-4 px-10 rounded-full transform hover:scale-105 transition-transform duration-300 shadow-lg"
        >
          Draw a Dare
        </button>
      </div>
      <p className="text-brand-text-secondary text-sm">
        A playful way to explore intimacy and communication together.
      </p>
    </div>
  );

  return (
    <div className="bg-brand-surface p-6 sm:p-8 rounded-xl shadow-2xl border border-brand-border/50 flex flex-col items-center min-h-[500px]">
      {isConsentModalVisible && <ConsentModal onConsent={handleConsentSuccess} onDecline={() => setConsentModalVisible(false)} />}
      
      <div className="w-full flex justify-between items-start mb-6 gap-4">
        <div>
           <h2 className="text-xl sm:text-2xl font-bold text-brand-primary">{selectedPack.name}</h2>
            <button onClick={handleChangePack} className="text-xs text-brand-text-secondary hover:text-white transition-colors flex items-center gap-1 mt-1">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" /></svg>
              Change Pack
            </button>
        </div>
        <button onClick={resetGame} className="text-xs text-brand-text-secondary hover:text-white transition-colors flex items-center gap-1 p-1 rounded-md hover:bg-brand-border/50">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h5M20 20v-5h-5M4 4l16 16" transform="rotate(90 12 12)" /></svg>
          Reset
        </button>
      </div>
     
      <div className="flex-grow flex justify-center items-center w-full">
        {currentCard ? <GameCard card={currentCard} /> : <GameControls />}
      </div>

      <div className="h-12 mt-6 flex items-center justify-center">
        {currentCard && passesLeft > 0 && (
          <button onClick={handlePass} className="bg-brand-border text-brand-text-secondary font-semibold py-2 px-6 rounded-full hover:bg-brand-border/70 transition-colors">
            Pass ({passesLeft} left)
          </button>
        )}
        {!currentCard && (
           <p className="text-brand-text-secondary text-sm">Passes remaining: {passesLeft}</p>
        )}
      </div>
    </div>
  );
};

export default TruthOrDareUI;
