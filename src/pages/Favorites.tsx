import { motion, AnimatePresence } from 'motion/react';
import { Star, Trash2, Play, Globe, Filter } from 'lucide-react';
import { useFavorites } from '../hooks/useFavorites';
import GlitchText from '../components/GlitchText';
import { Page } from '../types';

function getArtistImage(name: string): string {
  return `https://picsum.photos/seed/${encodeURIComponent(name)}/400/400`;
}

interface FavoritesProps {
  onPageChange: (page: Page) => void;
}

export default function Favorites({ onPageChange }: FavoritesProps) {
  const { favorites, removeFavorite } = useFavorites();

  return (
    <div className="min-h-screen pt-24 pb-24 px-6">
      <div className="max-w-7xl mx-auto">
        <header className="mb-20 flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div>
            <GlitchText text="MES FAVORIS" as="h1" className="text-5xl md:text-8xl mb-4" />
            <p className="text-steel font-mono tracking-widest uppercase">Ta collection personnelle de reliques sonores</p>
          </div>
          <div className="flex items-center gap-4">
            <button className="px-6 py-3 border border-steel/30 text-steel hover:border-blood hover:text-blood transition-all font-mono text-xs uppercase tracking-widest flex items-center gap-2">
              <Filter className="w-4 h-4" /> Filtrer
            </button>
            <div className="text-blood font-metal text-2xl">
              {favorites.length} <span className="text-steel text-sm font-mono uppercase">Items</span>
            </div>
          </div>
        </header>

        {favorites.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            <AnimatePresence mode="popLayout">
              {favorites.map((band) => (
                <motion.div
                  key={band.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="metal-border bg-zinc-900/40 p-6 group flex flex-col"
                >
                  <div className="aspect-square metal-border mb-6 overflow-hidden relative">
                    <img 
                      src={getArtistImage(band.name)} 
                      alt={band.name}
                      className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <button className="w-16 h-16 bg-blood rounded-full flex items-center justify-center text-white transform scale-90 group-hover:scale-100 transition-all">
                        <Play className="w-8 h-8 fill-current ml-1" />
                      </button>
                    </div>
                  </div>

                  <div className="flex-grow">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[10px] font-mono text-blood uppercase tracking-widest">{band.genre}</span>
                      <span className="flex items-center gap-1 text-steel text-[10px] font-mono uppercase">
                        <Globe className="w-3 h-3" /> {band.country}
                      </span>
                    </div>
                    <h3 className="text-3xl mb-4 font-metal group-hover:text-blood transition-colors">{band.name}</h3>
                  </div>

                  <div className="flex gap-4 pt-6 border-t border-steel/20">
                    <button 
                      onClick={() => removeFavorite(band.id)}
                      className="flex-1 py-3 border border-steel/30 text-steel hover:border-blood hover:text-blood transition-all flex items-center justify-center gap-2 font-mono text-[10px] uppercase tracking-widest"
                    >
                      <Trash2 className="w-4 h-4" /> Retirer
                    </button>
                    <button className="px-4 py-3 bg-zinc-800 hover:bg-blood text-white transition-all">
                      <Star className="w-4 h-4 fill-current" />
                    </button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        ) : (
          <div className="py-40 text-center border border-dashed border-steel/20">
            <Star className="w-20 h-20 text-steel/20 mx-auto mb-8 animate-pulse" />
            <h2 className="text-4xl mb-4 text-steel">Le vide absolu</h2>
            <p className="text-steel font-mono uppercase tracking-widest mb-12 max-w-md mx-auto">
              Votre collection est vide. Explorez l'abîme pour y trouver vos premières reliques.
            </p>
            <button 
              onClick={() => onPageChange('soul')}
              className="px-10 py-4 bg-blood text-white font-metal text-2xl hover:bg-red-700 transition-all"
            >
              Commencer l'exploration
            </button>
          </div>
        )}

        {/* Collection Section Bonus */}
        {favorites.length > 0 && (
          <section className="mt-32 p-12 metal-border bg-zinc-950/50">
            <div className="flex flex-col md:flex-row items-center justify-between gap-8">
              <div>
                <h2 className="text-4xl mb-2">Collections</h2>
                <p className="text-steel font-mono text-xs uppercase tracking-widest">Organisez vos découvertes par thématiques</p>
              </div>
              <button className="px-8 py-4 bg-blood text-white font-metal text-2xl hover:bg-red-700 transition-all">
                Créer une collection
              </button>
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
