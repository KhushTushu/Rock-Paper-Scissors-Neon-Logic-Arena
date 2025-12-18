
import React, { useState } from 'react';
import { AppView } from './types';
import StoryGenerator from './components/StoryGenerator';
import RockPaperScissors from './components/RockPaperScissors';
import AdGenerator from './components/AdGenerator';
import ExpenseTracker from './components/ExpenseTracker';
import BusinessChat from './components/BusinessChat';
import TourGuide from './components/TourGuide';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<AppView>(AppView.STORY);

  const NavItem: React.FC<{ view: AppView; label: string; icon: string }> = ({ view, label, icon }) => (
    <button
      onClick={() => setCurrentView(view)}
      className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 group ${
        currentView === view 
          ? 'bg-zinc-800 text-white shadow-lg' 
          : 'text-zinc-400 hover:text-zinc-100 hover:bg-zinc-900'
      }`}
    >
      <span className="text-xl group-hover:scale-110 transition-transform">{icon}</span>
      <span className="font-medium text-sm hidden md:block">{label}</span>
    </button>
  );

  const renderView = () => {
    switch (currentView) {
      case AppView.STORY: return <StoryGenerator />;
      case AppView.RPS: return <RockPaperScissors />;
      case AppView.AD_COPY: return <AdGenerator />;
      case AppView.EXPENSE: return <ExpenseTracker />;
      case AppView.BUSINESS_CHAT: return <BusinessChat />;
      case AppView.TOUR_GUIDE: return <TourGuide />;
      default: return <StoryGenerator />;
    }
  };

  return (
    <div className="flex min-h-screen bg-zinc-950 text-zinc-100 transition-colors duration-1000">
      {/* Sidebar */}
      <nav className="w-20 md:w-64 border-r border-zinc-900 p-4 flex flex-col gap-2 shrink-0 h-screen sticky top-0 bg-zinc-950/50 backdrop-blur-md z-50">
        <div className="mb-8 px-4 py-2">
          <h1 className="text-xl font-bold tracking-tighter hidden md:block">LUMINA <span className="text-zinc-500">STUDIO</span></h1>
          <div className="w-8 h-8 bg-gradient-to-tr from-indigo-500 to-purple-500 rounded-lg md:hidden"></div>
        </div>
        
        <NavItem view={AppView.STORY} label="Story Canvas" icon="📖" />
        <NavItem view={AppView.RPS} label="Neon Arena" icon="🕹️" />
        <NavItem view={AppView.AD_COPY} label="Conversion Studio" icon="✨" />
        <NavItem view={AppView.EXPENSE} label="Calm Finance" icon="📊" />
        <NavItem view={AppView.BUSINESS_CHAT} label="Executive Chat" icon="👔" />
        <NavItem view={AppView.TOUR_GUIDE} label="Living Map" icon="🗺️" />

        <div className="mt-auto p-4 hidden md:block">
          <p className="text-[10px] text-zinc-600 uppercase tracking-widest font-bold">Powered by Gemini</p>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-1 relative">
        {renderView()}
      </main>
    </div>
  );
};

export default App;
