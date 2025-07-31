import React, { useState, useCallback } from 'react';
import { CoPilotMode } from './types';
import Header from './components/Header';
import Footer from './components/Footer';
import CoPilotUI from './components/CoPilotUI';
import TruthOrDareUI from './components/TruthOrDareUI';
import ScreeningQuestionsUI from './components/ScreeningQuestionsUI';
import EmergencyStarterUI from './components/EmergencyStarterUI';
import GlossaryUI from './components/GlossaryUI';

const App: React.FC = () => {
  const [activeMode, setActiveMode] = useState<CoPilotMode>(CoPilotMode.Outreach);

  const renderTabButton = useCallback((mode: CoPilotMode, label: string) => {
    const isActive = activeMode === mode;
    return (
      <button
        onClick={() => setActiveMode(mode)}
        className={`flex-shrink-0 px-4 md:px-6 py-3 text-sm font-bold transition-all duration-300 rounded-full focus:outline-none focus:ring-2 focus:ring-brand-primary focus:ring-opacity-50
          ${isActive ? 'bg-brand-primary text-white shadow-lg' : 'bg-brand-surface text-brand-text-secondary hover:bg-brand-border'}`}
      >
        {label}
      </button>
    );
  }, [activeMode]);

  return (
    <div className="min-h-screen bg-brand-background flex flex-col">
      <Header />
      <main className="flex-grow container mx-auto px-4 py-8 flex flex-col items-center">
        <div className="w-full max-w-4xl">
          <div className="p-2 mb-8 bg-brand-surface rounded-full shadow-md flex justify-start items-center overflow-x-auto gap-2 no-scrollbar">
            {renderTabButton(CoPilotMode.Outreach, "Outreach Generator")}
            {renderTabButton(CoPilotMode.Response, "Response Optimizer")}
            {renderTabButton(CoPilotMode.Boundary, "Desire Articulator")}
            {renderTabButton(CoPilotMode.TruthOrDare, "Truth or Dare")}
            {renderTabButton(CoPilotMode.ScreeningQuestions, "Screening Questions")}
            {renderTabButton(CoPilotMode.EmergencyStarter, "Emergency Starter")}
            {renderTabButton(CoPilotMode.Glossary, "Glossary & Guide")}
          </div>
          
          <div className="transition-opacity duration-500">
            {activeMode === CoPilotMode.Outreach && (
              <CoPilotUI
                key={CoPilotMode.Outreach}
                mode={CoPilotMode.Outreach}
                title="Craft Your Opening Message"
                description="Input details from a potential connection's profile. Our AI will generate compelling, tailored opening messages to spark interest."
                inputLabel="Paste Profile Details Here"
                goalLabel={null}
                placeholder="e.g., 'We are an adventurous couple in our 30s who love hiking... Their profile says they enjoy board games and whiskey.'"
              />
            )}
            {activeMode === CoPilotMode.Response && (
              <CoPilotUI
                key={CoPilotMode.Response}
                mode={CoPilotMode.Response}
                title="Optimize Your Response"
                description="Received a message? Paste it below, state your goal, and our AI will suggest responses to guide the conversation effectively."
                inputLabel="Paste Received Message Here"
                goalLabel="What is your goal for this conversation?"
                placeholder="e.g., 'Hey, thanks for the message! We liked your profile too.'"
              />
            )}
            {activeMode === CoPilotMode.Boundary && (
              <CoPilotUI
                key={CoPilotMode.Boundary}
                mode={CoPilotMode.Boundary}
                title="Articulate Your Desires & Boundaries"
                description="Need to express a specific desire or set a clear boundary? Describe it below, and our AI will help you phrase it perfectly."
                inputLabel="Describe Your Desire or Boundary"
                goalLabel={null}
                placeholder="e.g., 'I want to communicate that we are looking for an emotional connection before anything physical.'"
              />
            )}
            {activeMode === CoPilotMode.TruthOrDare && (
              <TruthOrDareUI key={CoPilotMode.TruthOrDare} />
            )}
            {activeMode === CoPilotMode.ScreeningQuestions && (
              <ScreeningQuestionsUI key={CoPilotMode.ScreeningQuestions} />
            )}
            {activeMode === CoPilotMode.EmergencyStarter && (
              <EmergencyStarterUI key={CoPilotMode.EmergencyStarter} />
            )}
            {activeMode === CoPilotMode.Glossary && (
              <GlossaryUI key={CoPilotMode.Glossary} />
            )}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default App;