
import React, { useState } from 'react';
import { generateAdCopy } from '../services/geminiService';

interface Ad {
  headline: string;
  body: string;
  cta: string;
}

const AdGenerator: React.FC = () => {
  const [product, setProduct] = useState('');
  const [target, setTarget] = useState('');
  const [ads, setAds] = useState<Ad[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [copyStatus, setCopyStatus] = useState<number | null>(null);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!product || !target || isLoading) return;
    setIsLoading(true);
    try {
      const results = await generateAdCopy(product, target);
      setAds(results);
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopy = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopyStatus(index);
    setTimeout(() => setCopyStatus(null), 2000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#1a1c1e] to-[#0d1f21] p-8 md:p-16 flex flex-col items-center">
      <div className="max-w-5xl w-full flex flex-col gap-12">
        <header className="space-y-2 border-l-4 border-teal-500 pl-6">
          <h2 className="text-4xl font-bold tracking-tight text-white uppercase italic">Conversion Studio</h2>
          <p className="text-teal-400/70 font-medium tracking-wide">AI-DRIVEN MARKETING ACCELERATOR</p>
        </header>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Controls */}
          <div className="md:col-span-1 space-y-6">
            <form onSubmit={handleGenerate} className="bg-white/5 p-6 rounded-2xl border border-white/10 space-y-4">
              <div className="space-y-1">
                <label className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold">Product Name</label>
                <input
                  value={product}
                  onChange={(e) => setProduct(e.target.value)}
                  className="w-full bg-zinc-900/50 border border-zinc-800 rounded-lg px-4 py-3 text-sm focus:border-teal-500 focus:outline-none transition-colors"
                  placeholder="e.g. Lumina Pro Headphones"
                />
              </div>
              <div className="space-y-1">
                <label className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold">Target Audience</label>
                <input
                  value={target}
                  onChange={(e) => setTarget(e.target.value)}
                  className="w-full bg-zinc-900/50 border border-zinc-800 rounded-lg px-4 py-3 text-sm focus:border-teal-500 focus:outline-none transition-colors"
                  placeholder="e.g. Digital Nomads"
                />
              </div>
              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-4 bg-teal-500 hover:bg-teal-400 text-zinc-950 font-bold rounded-lg transition-all transform hover:translate-y-[-2px] active:translate-y-0 disabled:opacity-50"
              >
                {isLoading ? 'ANALYZING MARKET...' : 'GENERATE CONVERSIONS'}
              </button>
            </form>
          </div>

          {/* Results */}
          <div className="md:col-span-2 space-y-6">
            {!ads.length && !isLoading && (
              <div className="h-64 flex flex-col items-center justify-center text-zinc-600 border border-dashed border-zinc-800 rounded-2xl">
                <span className="text-4xl mb-4">📢</span>
                <p>Input your product details to generate high-converting copy.</p>
              </div>
            )}
            
            {isLoading && (
              <div className="space-y-4">
                {[1,2,3].map(i => (
                  <div key={i} className="h-40 bg-white/5 animate-pulse rounded-2xl border border-white/10" />
                ))}
              </div>
            )}

            <div className="space-y-6">
              {ads.map((ad, idx) => (
                <div 
                  key={idx} 
                  className="group bg-zinc-900/40 p-8 rounded-2xl border border-white/5 hover:border-teal-500/30 transition-all animate-in fade-in slide-in-from-right-4 duration-500"
                  style={{ animationDelay: `${idx * 150}ms` }}
                >
                  <div className="flex justify-between items-start mb-4">
                    <span className="text-[10px] bg-teal-500/10 text-teal-400 px-3 py-1 rounded-full border border-teal-500/20 font-bold tracking-widest uppercase">Variant 0{idx + 1}</span>
                    <button 
                      onClick={() => handleCopy(`${ad.headline}\n${ad.body}\n${ad.cta}`, idx)}
                      className="text-zinc-500 hover:text-white transition-colors text-xs flex items-center gap-2"
                    >
                      {copyStatus === idx ? <span className="text-teal-400">Copied!</span> : <span>Copy to Clipboard</span>}
                    </button>
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-teal-400 transition-colors">{ad.headline}</h3>
                  <p className="text-zinc-400 leading-relaxed mb-6 font-light">{ad.body}</p>
                  <button className="px-6 py-2 border border-teal-500 text-teal-500 rounded font-bold uppercase text-xs tracking-widest hover:bg-teal-500 hover:text-zinc-950 transition-all">
                    {ad.cta}
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdGenerator;
