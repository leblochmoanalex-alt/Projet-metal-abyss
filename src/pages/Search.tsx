import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search as SearchIcon, Skull, ArrowRight, Zap, Mic2 } from 'lucide-react';
import { BANDS, STORIES, PODCASTS } from '../constants';
import GlitchText from '../components/GlitchText';
import BandModal from '../components/BandModal';
import { Band } from '../types';

export default function Search() {
  const [query, setQuery] = useState('');
  const [selectedBand, setSelectedBand] = useState<Band | null>(null);

  const results = query.length > 2 ? [
    ...BANDS.filter(b => b.name.toLowerCase().includes(query.toLowerCase()) || b.genre.toLowerCase().includes(query.toLowerCase())).map(b => ({ ...b, type: 'Band' })),
    ...STORIES.filter(s => s.title.toLowerCase().includes(query.toLowerCase())).map(s => ({ ...s, type: 'Story' })),
    ...PODCASTS.filter(p => p.title.toLowerCase().includes(query.toLowerCase())).map(p => ({ ...p, type: 'Podcast' })),
  ] : [];

  return (
    <div className="min-h-screen pt-24 pb-24 px-6">
      <div className="max-w-4xl mx-auto">
        <header className="mb-16 text-center">
          <GlitchText text="RECHERCHE DANS LES ABÎMES" as="h1" className="text-5xl md:text-8xl mb-8" />
          
          <div className="relative max-w-2xl mx-auto">
            <SearchIcon className="absolute left-6 top-1/2 -translate-y-1/2 text-steel w-6 h-6" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Chercher un groupe, une histoire, un podcast..."
              className="w-full bg-zinc-900/50 border-2 border-steel/20 focus:border-blood p-6 pl-16 text-xl font-mono outline-none transition-all placeholder:text-steel/50"
            />
          </div>
        </header>

        <div className="space-y-6">
          <AnimatePresence mode="popLayout">
            {results.length > 0 ? (
              results.map((result: any, i) => (
                <motion.div
                  key={`${result.type}-${result.id}`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ delay: i * 0.05 }}
                  onClick={() => {
                    if (result.type === 'Band') {
                      setSelectedBand(result as Band);
                    }
                  }}
                  className="metal-border p-6 bg-zinc-900/30 flex items-center gap-6 group cursor-pointer hover:bg-zinc-900/50"
                >
                  <div className="w-12 h-12 bg-zinc-800 flex items-center justify-center shrink-0">
                    {result.type === 'Band' && <Skull className="text-blood w-6 h-6" />}
                    {result.type === 'Story' && <Zap className="text-blood w-6 h-6" />}
                    {result.type === 'Podcast' && <Mic2 className="text-blood w-6 h-6" />}
                  </div>
                  
                  <div className="flex-grow">
                    <div className="flex items-center gap-3 mb-1">
                      <span className="text-[10px] font-mono text-blood uppercase tracking-widest">{result.type}</span>
                      {result.genre && <span className="text-[10px] font-mono text-steel uppercase">{result.genre}</span>}
                      {result.year && <span className="text-[10px] font-mono text-steel uppercase">{result.year}</span>}
                    </div>
                    <h3 className="text-2xl group-hover:text-blood transition-colors">{result.name || result.title}</h3>
                  </div>

                  <ArrowRight className="w-6 h-6 text-steel opacity-0 group-hover:opacity-100 transition-all" />
                </motion.div>
              ))
            ) : query.length > 2 ? (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-20 border border-dashed border-steel/20"
              >
                <p className="text-steel font-mono uppercase tracking-widest">Aucun résultat trouvé dans les profondeurs</p>
              </motion.div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 opacity-30">
                {[1, 2, 3, 4].map(n => (
                  <div key={n} className="metal-border h-24 bg-zinc-900/20" />
                ))}
              </div>
            )}
          </AnimatePresence>
        </div>

        {query.length <= 2 && (
          <div className="mt-20">
            <h2 className="text-2xl mb-8 text-steel font-mono uppercase tracking-widest text-center">Recherches Populaires</h2>
            <div className="flex flex-wrap justify-center gap-4">
              {['Cannibal Corpse', 'Swedish Death Metal', 'HM-2 Pedal', 'Morrisound', 'Technical Death', 'Underground Asia'].map(tag => (
                <button 
                  key={tag}
                  onClick={() => setQuery(tag)}
                  className="px-6 py-2 border border-steel/20 hover:border-blood hover:text-blood transition-all font-mono text-sm uppercase"
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      <BandModal band={selectedBand} onClose={() => setSelectedBand(null)} />
    </div>
  );
}
