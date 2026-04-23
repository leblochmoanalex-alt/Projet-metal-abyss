import { motion, AnimatePresence } from 'motion/react';
import { Skull, Play, MapPin } from 'lucide-react';
import { Band } from '../types';

interface BandModalProps {
  band: Band | null;
  onClose: () => void;
}

export default function BandModal({ band, onClose }: BandModalProps) {
  return (
    <AnimatePresence>
      {band && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-6">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/90 backdrop-blur-sm" 
          />
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            className="relative z-[120] w-full max-w-2xl bg-zinc-950 metal-border p-8 md:p-12 max-h-[90vh] overflow-y-auto custom-scrollbar"
          >
            <button 
              onClick={onClose}
              className="absolute top-4 right-4 text-steel hover:text-blood transition-colors"
            >
              <Skull className="w-8 h-8" />
            </button>

            <div className="mb-8">
              <div className="flex flex-col md:flex-row md:items-center gap-4 mb-2">
                <h2 className="text-4xl md:text-6xl text-blood font-metal">{band.name}</h2>
                <span className="inline-block px-3 py-1 bg-zinc-900 border border-steel/30 text-steel text-[10px] font-mono uppercase w-fit">
                  {band.region}
                </span>
              </div>
              <p className="text-xl text-dirty-white/80 font-mono uppercase tracking-widest">{band.genre} • {band.country}</p>
            </div>

            <div className="aspect-video w-full metal-border mb-8 overflow-hidden bg-zinc-900">
              <img 
                src={`https://picsum.photos/seed/${band.id}/800/450`} 
                alt={band.name} 
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                referrerPolicy="no-referrer"
              />
            </div>

            <div className="space-y-6 mb-10">
              <p className="text-lg text-dirty-white/70 leading-relaxed italic">
                "{band.description}"
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 bg-zinc-900/50 border border-steel/20">
                  <p className="text-[10px] text-steel uppercase font-mono mb-1">Mood Principal</p>
                  <p className="text-blood font-metal text-xl">{band.mood}</p>
                </div>
                <div className="p-4 bg-zinc-900/50 border border-steel/20">
                  <p className="text-[10px] text-steel uppercase font-mono mb-1">Statut Underground</p>
                  <p className="text-dirty-white font-metal text-xl">Légende du Culte</p>
                </div>
              </div>
              <div className="flex items-center gap-2 text-steel text-xs font-mono uppercase">
                <MapPin className="w-4 h-4 text-blood" /> Origine : {band.country}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              {band.spotifyUrl && (
                <a 
                  href={band.spotifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-4 bg-blood text-white font-metal text-2xl hover:bg-red-700 transition-all flex items-center justify-center gap-3"
                >
                  <Play className="w-6 h-6 fill-current" /> Écouter maintenant
                </a>
              )}
              <button 
                onClick={onClose}
                className="flex-1 py-4 border border-steel/50 text-dirty-white font-metal text-2xl hover:bg-dirty-white hover:text-black transition-all"
              >
                Fermer
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
