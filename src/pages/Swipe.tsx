import { motion, AnimatePresence } from 'motion/react';
import { Skull, X, Heart, Star, Zap, Globe, Info } from 'lucide-react';
import { useState } from 'react';
import { useSwipeLogic } from '../hooks/useSwipeLogic';
import GlitchText from '../components/GlitchText';

function getArtistImage(name: string): string {
  return `https://picsum.photos/seed/${encodeURIComponent(name)}/800/1200`;
}

export default function Swipe() {
  const { 
    currentBand, 
    handleSwipe, 
    handleFavorite, 
    explorationMode, 
    toggleExplorationMode 
  } = useSwipeLogic();

  const [exitX, setExitX] = useState<number | string>(0);

  const onSwipe = (direction: 'left' | 'right') => {
    setExitX(direction === 'left' ? -1000 : 1000);
    setTimeout(() => {
      handleSwipe(direction, currentBand);
      setExitX(0);
    }, 200);
  };

  return (
    <div className="flex flex-col items-center">
      <div className="max-w-4xl w-full text-center mb-12">
        <GlitchText text="DÉCOUVERTE ABYSSALE" as="h1" className="text-5xl md:text-7xl mb-4" />
        <p className="text-steel font-mono tracking-widest uppercase">Swipe pour explorer les profondeurs</p>
      </div>

      <div className="relative w-full max-w-md aspect-[3/4] mb-12">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentBand.id}
            initial={{ scale: 0.9, opacity: 0, rotate: -5 }}
            animate={{ scale: 1, opacity: 1, rotate: 0, x: 0 }}
            exit={{ x: exitX, opacity: 0, rotate: exitX === -1000 ? -20 : 20 }}
            transition={{ type: 'spring', damping: 20, stiffness: 300 }}
            className="absolute inset-0 metal-border bg-zinc-950 overflow-hidden shadow-2xl"
          >
            <img 
              src={getArtistImage(currentBand.name)} 
              alt={currentBand.name}
              className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
              referrerPolicy="no-referrer"
            />
            
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
            
            <div className="absolute bottom-0 left-0 w-full p-8">
              <div className="flex items-center gap-3 mb-2">
                <span className="px-2 py-0.5 bg-blood text-white text-[10px] font-mono uppercase tracking-widest">
                  {currentBand.mood}
                </span>
                <span className="flex items-center gap-1 text-steel text-[10px] font-mono uppercase">
                  <Globe className="w-3 h-3" /> {currentBand.country}
                </span>
              </div>
              <h2 className="text-4xl md:text-5xl mb-2 font-metal">{currentBand.name}</h2>
              <p className="text-blood font-mono text-sm uppercase tracking-widest mb-4">{currentBand.genre}</p>
              <p className="text-dirty-white/70 text-sm line-clamp-2 font-sans italic">
                {currentBand.description}
              </p>
            </div>

            {/* Visual Feedback Overlays */}
            <div className="absolute top-10 left-10 -rotate-12 opacity-0 group-hover:opacity-100 transition-opacity">
               {/* These would be triggered by drag position in a full implementation */}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="flex items-center gap-6">
        <button 
          onClick={() => onSwipe('left')}
          className="w-16 h-16 rounded-full border border-steel/30 flex items-center justify-center text-steel hover:border-blood hover:text-blood transition-all group"
        >
          <X className="w-8 h-8 group-hover:scale-110 transition-transform" />
        </button>

        <button 
          onClick={() => handleFavorite(currentBand)}
          className="w-20 h-20 rounded-full border-2 border-blood flex items-center justify-center text-blood hover:bg-blood hover:text-white transition-all group"
        >
          <Star className="w-10 h-10 group-hover:scale-110 transition-transform fill-current" />
        </button>

        <button 
          onClick={() => onSwipe('right')}
          className="w-16 h-16 rounded-full border border-steel/30 flex items-center justify-center text-steel hover:border-blood hover:text-blood transition-all group"
        >
          <Heart className="w-8 h-8 group-hover:scale-110 transition-transform fill-current" />
        </button>
      </div>

      <div className="mt-16 flex flex-col items-center gap-6">
        <button 
          onClick={toggleExplorationMode}
          className={`px-8 py-3 border font-mono text-xs uppercase tracking-[0.2em] transition-all flex items-center gap-3 ${
            explorationMode ? 'bg-blood border-blood text-white' : 'border-steel/30 text-steel hover:border-blood hover:text-blood'
          }`}
        >
          <Zap className={`w-4 h-4 ${explorationMode ? 'fill-current' : ''}`} />
          Mode Exploration : {explorationMode ? 'ACTIF' : 'INACTIF'}
        </button>
        
        <p className="text-steel font-mono text-[10px] uppercase tracking-widest opacity-50 max-w-xs text-center">
          {explorationMode 
            ? "Mélange de styles hors de votre zone de confort." 
            : "Suggestions basées sur votre ADN musical."}
        </p>
      </div>
    </div>
  );
}
