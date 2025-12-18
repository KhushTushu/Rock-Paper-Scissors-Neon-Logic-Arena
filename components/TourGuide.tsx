
import React, { useState } from 'react';
import { getTravelGuide } from '../services/geminiService';

interface GuideData {
  description: string;
  locations: string[];
  secret: string;
}

const TourGuide: React.FC = () => {
  const [destination, setDestination] = useState('');
  const [guideData, setGuideData] = useState<GuideData | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleExplore = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!destination || isLoading) return;
    setIsLoading(true);
    try {
      const data = await getTravelGuide(destination);
      setGuideData(data);
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#fdfaf6] text-zinc-900 p-8 md:p-16 flex flex-col items-center">
      <div className="max-w-4xl w-full flex flex-col gap-16">
        <header className="text-center space-y-4">
          <div className="inline-block px-4 py-1 bg-amber-100 text-amber-800 text-[10px] font-black uppercase tracking-[0.3em] rounded-full mb-2">Living Map Explorer</div>
          <h2 className="serif text-6xl font-light italic">Where to next?</h2>
          <form onSubmit={handleExplore} className="mt-8 flex justify-center">
            <div className="relative group w-full max-w-md">
              <input
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                placeholder="Enter a city or hidden corner..."
                className="w-full bg-transparent border-b-2 border-zinc-200 py-3 px-2 text-2xl font-light focus:outline-none focus:border-amber-400 transition-colors"
              />
              <button 
                type="submit"
                className="absolute right-0 bottom-3 text-amber-600 font-bold hover:scale-110 transition-transform"
              >
                DISCOVER
              </button>
              <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-amber-400 group-focus-within:w-full transition-all duration-700" />
            </div>
          </form>
        </header>

        {!guideData && !isLoading && (
          <div className="grid grid-cols-3 gap-6 opacity-30">
            {[1,2,3].map(i => (
              <div key={i} className="aspect-[3/4] bg-zinc-200 rounded-3xl" />
            ))}
          </div>
        )}

        {isLoading && (
          <div className="flex flex-col items-center gap-4 py-20">
            <div className="w-16 h-1 bg-amber-200 overflow-hidden rounded-full">
              <div className="w-1/2 h-full bg-amber-600 animate-[typewriter_2s_infinite]" />
            </div>
            <p className="text-xs uppercase font-bold tracking-widest text-zinc-400">Charting the course...</p>
          </div>
        )}

        {guideData && (
          <div className="space-y-16 animate-in fade-in duration-1000">
            {/* Postcard View */}
            <div className="bg-white p-8 md:p-12 shadow-2xl rounded-sm border-t-[20px] border-amber-500/10 transform rotate-1 relative">
              <div className="absolute top-6 right-6 w-24 h-24 border-4 border-amber-100 flex items-center justify-center grayscale">
                <span className="text-4xl">⚓</span>
              </div>
              <h3 className="serif text-4xl mb-6 underline decoration-amber-200 underline-offset-8 decoration-4">{destination}</h3>
              <p className="serif text-xl leading-relaxed italic text-zinc-700 max-w-2xl mb-12">
                {guideData.description}
              </p>
              
              <div className="grid md:grid-cols-3 gap-8 border-t border-zinc-100 pt-10">
                <div className="space-y-4">
                  <h4 className="text-[10px] font-black uppercase tracking-widest text-amber-600">The Essentials</h4>
                  <ul className="space-y-2">
                    {guideData.locations.map((loc, i) => (
                      <li key={i} className="text-sm font-medium hover:text-amber-600 cursor-pointer transition-colors">✦ {loc}</li>
                    ))}
                  </ul>
                </div>
                <div className="md:col-span-2 space-y-4">
                  <h4 className="text-[10px] font-black uppercase tracking-widest text-amber-600">The Local Secret</h4>
                  <div className="bg-amber-50 p-6 rounded-2xl italic text-sm text-amber-900 leading-relaxed border border-amber-100">
                    "{guideData.secret}"
                  </div>
                </div>
              </div>
            </div>

            {/* Visual Accents */}
            <div className="grid grid-cols-2 gap-8 h-48">
              <div 
                className="bg-cover bg-center rounded-3xl grayscale hover:grayscale-0 transition-all duration-700" 
                style={{ backgroundImage: `url(https://picsum.photos/seed/${destination}1/600/400)` }} 
              />
              <div 
                className="bg-cover bg-center rounded-3xl grayscale hover:grayscale-0 transition-all duration-700 translate-y-8" 
                style={{ backgroundImage: `url(https://picsum.photos/seed/${destination}2/600/400)` }} 
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default TourGuide;
