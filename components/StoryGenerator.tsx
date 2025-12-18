
import React, { useState, useEffect, useRef } from 'react';
import { generateStory } from '../services/geminiService';

const StoryGenerator: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [storyData, setStoryData] = useState<{ story: string; mood: string } | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [typedText, setTypedText] = useState('');
  const [particles, setParticles] = useState<any[]>([]);
  
  const moodColors: Record<string, string> = {
    happy: 'bg-amber-900/40',
    sad: 'bg-blue-900/40',
    intense: 'bg-red-900/40',
    calm: 'bg-teal-900/40',
    mysterious: 'bg-purple-900/40',
    default: 'bg-zinc-950'
  };

  useEffect(() => {
    // Generate floating particles
    const p = Array.from({ length: 15 }).map((_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      size: `${Math.random() * 4 + 2}px`,
      delay: `${Math.random() * 10}s`,
    }));
    setParticles(p);
  }, []);

  useEffect(() => {
    if (storyData?.story) {
      setTypedText('');
      let i = 0;
      const interval = setInterval(() => {
        setTypedText((prev) => prev + storyData.story.charAt(i));
        i++;
        if (i >= storyData.story.length) clearInterval(interval);
      }, 30);
      return () => clearInterval(interval);
    }
  }, [storyData]);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim() || isLoading) return;
    setIsLoading(true);
    try {
      const data = await generateStory(prompt);
      setStoryData(data);
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const currentMood = storyData?.mood || 'default';

  return (
    <div className={`relative min-h-screen transition-colors duration-2000 ease-in-out p-8 md:p-16 flex flex-col items-center ${moodColors[currentMood]}`}>
      {/* Background Particles */}
      {particles.map(p => (
        <div 
          key={p.id} 
          className="particle" 
          style={{ left: p.left, top: p.top, width: p.size, height: p.size, animationDelay: p.delay }}
        />
      ))}

      <div className="max-w-3xl w-full z-10 flex flex-col gap-12">
        <header className="text-center space-y-4">
          <h2 className="serif text-5xl md:text-6xl font-medium tracking-tight">Story Canvas</h2>
          <p className="text-zinc-400 font-light tracking-wide italic">Where prompts become living tapestries...</p>
        </header>

        <form onSubmit={handleGenerate} className="flex flex-col gap-4">
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="A clockmaker who can rewind time for everyone but himself..."
            className="w-full bg-white/5 border border-white/10 rounded-2xl p-6 h-32 focus:outline-none focus:ring-2 focus:ring-amber-500/50 transition-all text-lg font-light leading-relaxed"
          />
          <button
            type="submit"
            disabled={isLoading}
            className="self-end px-8 py-3 bg-white text-zinc-950 font-medium rounded-full hover:scale-105 transition-transform disabled:opacity-50 disabled:hover:scale-100"
          >
            {isLoading ? 'Whispering to the Muse...' : 'Weave Story'}
          </button>
        </form>

        {storyData && (
          <div className="mt-8 animate-in fade-in slide-in-from-bottom-8 duration-1000">
            <div className="bg-black/20 backdrop-blur-sm p-10 rounded-3xl border border-white/5 shadow-2xl">
              <div className="serif text-2xl md:text-3xl leading-relaxed text-zinc-200 font-light whitespace-pre-wrap">
                {typedText}
                <span className="inline-block w-1 h-8 bg-amber-400 ml-1 animate-pulse" />
              </div>
              <div className="mt-8 pt-6 border-t border-white/5 flex justify-between items-center text-xs uppercase tracking-widest text-zinc-500">
                <span>Mood: {currentMood}</span>
                <span>Lumina Engine v1.0</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default StoryGenerator;
