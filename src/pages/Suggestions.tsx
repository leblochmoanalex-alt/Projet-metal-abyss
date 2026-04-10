import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Compass, Skull, Zap, Cloud, Ghost, Play, ArrowRight } from 'lucide-react';
import { BANDS } from '../constants';
import GlitchText from '../components/GlitchText';
import BandModal from '../components/BandModal';
import { Band, Page } from '../types';

interface SuggestionsProps {
  onPageChange: (page: Page) => void;
}

export default function Suggestions({ onPageChange }: SuggestionsProps) {
  const [activeMood, setActiveMood] = useState<string | null>(null);
  const [selectedBand, setSelectedBand] = useState<Band | null>(null);

  const moods = [
    { id: 'Brutal', label: 'Brutal', icon: Skull, desc: 'Violence pure et riffs écrasants.' },
    { id: 'Atmospheric', label: 'Atmosphérique', icon: Cloud, desc: 'Paysages sonores sombres et immersifs.' },
    { id: 'Technical', label: 'Technique', icon: Zap, desc: 'Précision chirurgicale et complexité.' },
    { id: 'Occult', label: 'Occulte', icon: Ghost, desc: 'Rituels sombres et thématiques ésotériques.' },
  ];

  const suggestedBands = activeMood 
    ? BANDS.filter(b => b.mood === activeMood).slice(0, 4)
    : [];

  return (
    <div className="min-h-screen pt-24 pb-24 px-6">
      <div className="max-w-7xl mx-auto">
        <header className="mb-20 text-center">
          <GlitchText text="ORACLE DES ABÎMES" as="h1" className="text-5xl md:text-8xl mb-4" />
          <p className="text-steel font-mono tracking-widest uppercase">Laisse l'obscurité guider tes pas</p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {moods.map((mood) => (
            <button
              key={mood.id}
              onClick={() => setActiveMood(mood.id)}
              className={`metal-border p-8 text-left transition-all group ${
                activeMood === mood.id ? 'bg-blood border-blood' : 'bg-zinc-900/50 hover:bg-zinc-900'
              }`}
            >
              <mood.icon className={`w-12 h-12 mb-6 transition-transform group-hover:scale-110 ${
                activeMood === mood.id ? 'text-white' : 'text-blood'
              }`} />
              <h3 className={`text-3xl mb-2 ${activeMood === mood.id ? 'text-white' : 'text-dirty-white'}`}>
                {mood.label}
              </h3>
              <p className={`text-sm ${activeMood === mood.id ? 'text-white/80' : 'text-steel'}`}>
                {mood.desc}
              </p>
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          {activeMood ? (
            <motion.div
              key={activeMood}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-8"
            >
              <div className="flex items-center justify-between border-b border-steel/20 pb-4">
                <h2 className="text-4xl">Suggestions {activeMood}</h2>
                <button className="text-blood font-mono text-xs uppercase tracking-widest hover:underline">
                  Voir tout
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {suggestedBands.map((band) => (
                  <div key={band.id} className="metal-border p-6 bg-zinc-900/30 flex gap-6 items-center group">
                    <div className="w-24 h-24 bg-zinc-800 flex-shrink-0 metal-border overflow-hidden">
                      <img 
                        src={`https://picsum.photos/seed/${band.id}/200/200`} 
                        alt={band.name} 
                        className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <div className="flex-grow">
                      <h3 className="text-2xl mb-1 group-hover:text-blood transition-colors">{band.name}</h3>
                      <p className="text-xs text-steel font-mono uppercase mb-3">{band.genre} • {band.country}</p>
                      <button 
                        onClick={() => setSelectedBand(band)}
                        className="flex items-center gap-2 text-blood font-metal text-lg hover:translate-x-2 transition-transform"
                      >
                        <Play className="w-4 h-4 fill-current" /> Écouter
                      </button>
                    </div>
                    <ArrowRight className="w-6 h-6 text-steel opacity-0 group-hover:opacity-100 transition-all" />
                  </div>
                ))}
              </div>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-20 border border-dashed border-steel/20"
            >
              <Compass className="w-16 h-16 text-steel/30 mx-auto mb-6 animate-pulse" />
              <p className="text-steel font-mono uppercase tracking-widest">Sélectionne un mood pour recevoir des suggestions</p>
            </motion.div>
          )}
        </AnimatePresence>

        <section className="mt-32 p-12 metal-border bg-zinc-950 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-blood to-transparent" />
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-4xl mb-6">Basé sur ton historique</h2>
            <p className="text-steel mb-10">
              Ton ADN musical évolue à chaque écoute. Nos algorithmes underground analysent tes préférences pour déterrer les perles les plus sombres.
            </p>
            <div className="flex justify-center gap-8 mb-10">
              <div className="text-center">
                <p className="text-3xl text-blood font-metal">87%</p>
                <p className="text-[10px] text-steel uppercase font-mono">Brutalité</p>
              </div>
              <div className="text-center">
                <p className="text-3xl text-blood font-metal">64%</p>
                <p className="text-[10px] text-steel uppercase font-mono">Technique</p>
              </div>
              <div className="text-center">
                <p className="text-3xl text-blood font-metal">42%</p>
                <p className="text-[10px] text-steel uppercase font-mono">Atmosphère</p>
              </div>
            </div>
            <button 
              onClick={() => onPageChange('support')}
              className="px-8 py-3 bg-blood text-white font-metal text-xl hover:bg-red-700 transition-all"
            >
              Améliorer mes recommandations
            </button>
          </div>
        </section>
      </div>

      <BandModal band={selectedBand} onClose={() => setSelectedBand(null)} />
    </div>
  );
}
