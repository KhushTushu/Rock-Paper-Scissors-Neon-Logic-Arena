
import React, { useState, useRef, useEffect } from 'react';
import { getBusinessInsights } from '../services/geminiService';
import { ChatMessage } from '../types';

const BusinessChat: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'assistant', content: 'Good morning. I am ready to provide strategic insights for your business objectives. What is on the agenda today?' }
  ]);
  const [input, setInput] = useState('');
  const [isThinking, setIsThinking] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages, isThinking]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isThinking) return;

    const userMsg: ChatMessage = { role: 'user', content: input };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsThinking(true);

    try {
      const insight = await getBusinessInsights(input, messages);
      setMessages(prev => [...prev, { role: 'assistant', content: insight }]);
    } catch (err) {
      console.error(err);
    } finally {
      setIsThinking(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#080808] text-white p-4 md:p-12 flex items-center justify-center">
      <div className="w-full max-w-4xl h-[85vh] glass rounded-[2.5rem] flex flex-col shadow-2xl relative overflow-hidden">
        {/* Header */}
        <header className="p-8 border-b border-white/5 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl shadow-lg flex items-center justify-center font-bold italic">B</div>
            <div>
              <h2 className="text-lg font-bold tracking-tight">Executive Insight Engine</h2>
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
                <span className="text-[10px] text-zinc-500 uppercase font-bold tracking-widest">Strategy Mode Active</span>
              </div>
            </div>
          </div>
          <div className="flex gap-2">
            <div className="w-3 h-3 rounded-full bg-white/10" />
            <div className="w-3 h-3 rounded-full bg-white/10" />
            <div className="w-3 h-3 rounded-full bg-white/10" />
          </div>
        </header>

        {/* Chat Area */}
        <div ref={scrollRef} className="flex-1 overflow-y-auto p-8 space-y-8 custom-scrollbar">
          {messages.map((m, i) => (
            <div 
              key={i} 
              className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'} animate-in fade-in slide-in-from-bottom-4 duration-500`}
            >
              <div 
                className={`
                  max-w-[85%] p-6 rounded-3xl text-sm leading-relaxed
                  ${m.role === 'user' 
                    ? 'bg-zinc-800 text-zinc-200 rounded-br-none border border-white/5' 
                    : 'bg-gradient-to-br from-blue-600/20 to-purple-600/20 text-white rounded-bl-none border border-blue-500/20 shadow-xl shadow-blue-900/10'}
                `}
              >
                {m.content}
              </div>
            </div>
          ))}
          {isThinking && (
            <div className="flex justify-start animate-pulse">
              <div className="bg-white/5 p-4 rounded-full flex gap-1 items-center">
                <div className="w-1.5 h-1.5 bg-zinc-500 rounded-full" />
                <div className="w-1.5 h-1.5 bg-zinc-500 rounded-full animate-bounce" />
                <div className="w-1.5 h-1.5 bg-zinc-500 rounded-full" />
              </div>
            </div>
          )}
        </div>

        {/* Input */}
        <footer className="p-8 border-t border-white/5 bg-black/20">
          <form onSubmit={handleSend} className="relative group">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask for market expansion strategies..."
              className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 pr-16 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all text-sm font-light"
            />
            <button 
              type="submit"
              disabled={isThinking || !input.trim()}
              className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-white text-black rounded-xl flex items-center justify-center hover:scale-105 active:scale-95 transition-all disabled:opacity-20"
            >
              <span className="text-xl">→</span>
            </button>
          </form>
        </footer>
      </div>
    </div>
  );
};

export default BusinessChat;
