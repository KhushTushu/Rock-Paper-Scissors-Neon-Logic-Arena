
import React, { useState, useEffect } from 'react';

type Choice = 'ROCK' | 'PAPER' | 'SCISSORS';
type Result = 'WIN' | 'LOSE' | 'DRAW' | null;

const RockPaperScissors: React.FC = () => {
  const [userChoice, setUserChoice] = useState<Choice | null>(null);
  const [computerChoice, setComputerChoice] = useState<Choice | null>(null);
  const [result, setResult] = useState<Result>(null);
  const [score, setScore] = useState({ user: 0, ai: 0 });
  const [isRevealing, setIsRevealing] = useState(false);

  const choices: Choice[] = ['ROCK', 'PAPER', 'SCISSORS'];
  const icons: Record<Choice, string> = {
    ROCK: '🪨',
    PAPER: '📄',
    SCISSORS: '✂️'
  };

  const play = (choice: Choice) => {
    if (isRevealing) return;
    
    setIsRevealing(true);
    setUserChoice(choice);
    
    // Simulate computer delay
    setTimeout(() => {
      const comp = choices[Math.floor(Math.random() * choices.length)];
      setComputerChoice(comp);
      
      let res: Result = 'DRAW';
      if (
        (choice === 'ROCK' && comp === 'SCISSORS') ||
        (choice === 'PAPER' && comp === 'ROCK') ||
        (choice === 'SCISSORS' && comp === 'PAPER')
      ) {
        res = 'WIN';
        setScore(prev => ({ ...prev, user: prev.user + 1 }));
      } else if (choice !== comp) {
        res = 'LOSE';
        setScore(prev => ({ ...prev, ai: prev.ai + 1 }));
      }
      
      setResult(res);
      setIsRevealing(false);
    }, 800);
  };

  const resultStyles = {
    WIN: 'text-green-400 drop-shadow-[0_0_15px_rgba(74,222,128,0.5)]',
    LOSE: 'text-red-400 drop-shadow-[0_0_15px_rgba(248,113,113,0.5)]',
    DRAW: 'text-zinc-400 drop-shadow-[0_0_15px_rgba(161,161,170,0.5)]',
    null: ''
  };

  return (
    <div className="min-h-screen bg-[#050505] p-8 md:p-16 flex flex-col items-center justify-center gap-12 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-t from-cyan-950/20 to-transparent pointer-events-none" />
      
      <header className="z-10 text-center space-y-2">
        <h2 className="text-5xl font-black italic tracking-tighter neon-text text-cyan-400">NEON LOGIC ARENA</h2>
        <div className="flex justify-center gap-8 text-2xl font-mono text-zinc-500">
          <div className="flex flex-col items-center">
            <span className="text-xs uppercase tracking-widest text-zinc-600">PLAYER</span>
            <span className="text-white text-3xl">{score.user}</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-xs uppercase tracking-widest text-zinc-600">AI</span>
            <span className="text-white text-3xl">{score.ai}</span>
          </div>
        </div>
      </header>

      <div className="z-10 flex flex-col items-center gap-16 w-full max-w-4xl">
        {/* Game Stage */}
        <div className="flex justify-around items-center w-full h-64">
          <div className={`transition-all duration-300 transform ${userChoice && !isRevealing ? 'scale-125' : 'scale-100'}`}>
            {userChoice ? (
              <div className="flex flex-col items-center gap-4">
                <span className="text-8xl">{icons[userChoice]}</span>
                <span className="text-xs text-cyan-500 tracking-widest">USER_SELECT</span>
              </div>
            ) : (
              <div className="w-24 h-24 border-2 border-dashed border-zinc-800 rounded-full flex items-center justify-center text-zinc-800">?</div>
            )}
          </div>

          <div className="flex flex-col items-center gap-2">
            {isRevealing ? (
              <div className="w-12 h-12 border-4 border-cyan-500 border-t-transparent rounded-full animate-spin" />
            ) : result ? (
              <div className={`text-6xl font-black italic transform -rotate-12 animate-bounce ${resultStyles[result]}`}>
                {result}
              </div>
            ) : (
              <div className="text-zinc-700 font-mono italic">AWAITING_INPUT</div>
            )}
          </div>

          <div className={`transition-all duration-300 transform ${computerChoice && !isRevealing ? 'scale-125' : 'scale-100'}`}>
            {computerChoice && !isRevealing ? (
              <div className="flex flex-col items-center gap-4">
                <span className="text-8xl">{icons[computerChoice]}</span>
                <span className="text-xs text-red-500 tracking-widest">AI_LOGIC</span>
              </div>
            ) : (
              <div className="w-24 h-24 border-2 border-dashed border-zinc-800 rounded-full flex items-center justify-center text-zinc-800">?</div>
            )}
          </div>
        </div>

        {/* Inputs */}
        <div className="grid grid-cols-3 gap-6">
          {choices.map(c => (
            <button
              key={c}
              onClick={() => play(c)}
              disabled={isRevealing}
              className={`
                relative group p-8 rounded-2xl bg-zinc-900 border border-zinc-800 hover:border-cyan-500/50 transition-all
                ${userChoice === c ? 'neon-border bg-cyan-950/20' : ''}
                disabled:opacity-50 disabled:cursor-not-allowed
              `}
            >
              <span className="text-5xl group-hover:scale-110 transition-transform inline-block">{icons[c]}</span>
              <span className="block mt-4 text-[10px] tracking-[0.2em] font-mono text-zinc-600 group-hover:text-cyan-400 transition-colors">{c}</span>
              <div className="absolute inset-0 bg-cyan-400/0 group-hover:bg-cyan-400/5 transition-colors rounded-2xl" />
            </button>
          ))}
        </div>

        <button 
          onClick={() => { setUserChoice(null); setComputerChoice(null); setResult(null); }}
          className="text-zinc-600 hover:text-zinc-400 text-xs font-mono tracking-widest uppercase transition-colors"
        >
          &gt; RESET_ENGINE
        </button>
      </div>
    </div>
  );
};

export default RockPaperScissors;
