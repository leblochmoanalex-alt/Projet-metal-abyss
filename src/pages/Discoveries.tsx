import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Globe, Filter, Skull, Play, Info, MapPin, Lock, Heart } from 'lucide-react';
import { BANDS } from '../constants';
import { Band, Page } from '../types';
import GlitchText from '../components/GlitchText';
import BandModal from '../components/BandModal';

interface DiscoveriesProps {
  onPageChange: (page: Page) => void;
}

export default function Discoveries({ onPageChange }: DiscoveriesProps) {
  const [selectedRegion, setSelectedRegion] = useState<string>('All');
  const [selectedMood, setSelectedMood] = useState<string>('All');
  const [selectedBand, setSelectedBand] = useState<Band | null>(null);

  const regions = ['All', 'Scandinavia', 'USA', 'Eastern Europe', 'South America', 'Asia'];
  const moods = ['All', 'Brutal', 'Atmospheric', 'Technical', 'Occult'];

  const filteredBands = BANDS.filter(band => 
    (selectedRegion === 'All' || band.region === selectedRegion) &&
    (selectedMood === 'All' || band.mood === selectedMood)
  );

  return (
    <div className="min-h-screen pt-24 pb-24 px-6">
      <div className="max-w-7xl mx-auto">
        <header className="mb-16">
          <GlitchText text="LES PROFONDEURS DU METAL" as="h1" className="text-5xl md:text-8xl mb-4" />
          <p className="text-steel font-mono tracking-widest uppercase">Exploration des scènes underground mondiales</p>
        </header>

        {/* DNA Module */}
        <section className="mb-20 metal-border p-8 bg-zinc-900/30 backdrop-blur-sm">
          <div className="flex flex-col md:flex-row gap-8 items-center">
            <div className="w-32 h-32 rounded-full border-4 border-blood/20 flex items-center justify-center relative">
              <div className="absolute inset-0 border-4 border-blood border-t-transparent animate-spin rounded-full" />
              <Skull className="w-12 h-12 text-blood" />
            </div>
            <div>
              <h2 className="text-3xl mb-2">ADN MUSICAL</h2>
              <p className="text-steel mb-4">Profil actuel : <span className="text-blood">Brutal Death / Technical Hybrid</span></p>
              <div className="flex flex-wrap gap-2">
                {['Brutal', 'Technical', 'Old School', 'Gore'].map(tag => (
                  <span key={tag} className="px-3 py-1 bg-blood/10 border border-blood/30 text-blood text-xs font-mono uppercase">{tag}</span>
                ))}
              </div>
            </div>
            <button 
              onClick={() => onPageChange('soul')}
              className="md:ml-auto px-6 py-3 border border-blood text-blood hover:bg-blood hover:text-white transition-all font-metal text-xl"
            >
              Affiner mes goûts
            </button>
          </div>
        </section>

        {/* Filters */}
        <div className="flex flex-col md:flex-row gap-8 mb-12">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-4 text-steel font-mono text-xs uppercase tracking-widest">
              <Globe className="w-4 h-4" /> Région
            </div>
            <div className="flex flex-wrap gap-2">
              {regions.map(region => (
                <button
                  key={region}
                  onClick={() => setSelectedRegion(region)}
                  className={`px-4 py-2 text-sm font-mono uppercase transition-all ${
                    selectedRegion === region ? 'bg-blood text-white' : 'bg-zinc-900 text-steel hover:text-dirty-white'
                  }`}
                >
                  {region}
                </button>
              ))}
            </div>
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-4 text-steel font-mono text-xs uppercase tracking-widest">
              <Filter className="w-4 h-4" /> Mood
            </div>
            <div className="flex flex-wrap gap-2">
              {moods.map(mood => (
                <button
                  key={mood}
                  onClick={() => setSelectedMood(mood)}
                  className={`px-4 py-2 text-sm font-mono uppercase transition-all ${
                    selectedMood === mood ? 'bg-blood text-white' : 'bg-zinc-900 text-steel hover:text-dirty-white'
                  }`}
                >
                  {mood}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Band Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-20">
          <AnimatePresence mode="popLayout">
            {filteredBands.map((band) => (
              <motion.div
                key={band.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                whileHover={{ y: -5 }}
                className="metal-border bg-zinc-900/50 p-6 flex flex-col group"
              >
                <div className="flex justify-between items-start mb-4">
                  <span className="text-[10px] font-mono text-blood border border-blood/30 px-2 py-0.5 uppercase tracking-tighter">
                    {band.mood}
                  </span>
                  <div className="flex items-center gap-1 text-steel text-[10px] font-mono uppercase">
                    <MapPin className="w-3 h-3" /> {band.country}
                  </div>
                </div>
                <GlitchText 
                  text={band.name} 
                  as="h3" 
                  className="text-2xl mb-1 group-hover:text-blood transition-colors" 
                />
                <p className="text-xs text-steel mb-4 font-mono uppercase tracking-widest">{band.genre}</p>
                <p className="text-sm text-dirty-white/60 mb-6 line-clamp-2 flex-grow">{band.description}</p>
                <div className="flex gap-2">
                  <button 
                    onClick={() => setSelectedBand(band)}
                    className="flex-1 flex items-center justify-center gap-2 py-2 bg-zinc-800 hover:bg-blood transition-all text-[10px] font-mono uppercase tracking-widest text-dirty-white"
                  >
                    Voir fiche
                  </button>
                  {band.spotifyUrl && (
                    <a 
                      href={band.spotifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 flex items-center justify-center gap-2 py-2 bg-blood hover:bg-red-700 transition-all text-[10px] font-mono uppercase tracking-widest text-white"
                    >
                      Écouter
                    </a>
                  )}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Premium CTA */}
        <div className="text-center mb-32">
          <button 
            onClick={() => onPageChange('support')}
            className="group relative inline-flex items-center gap-4 px-12 py-6 bg-zinc-950 metal-border overflow-hidden"
          >
            <div className="absolute inset-0 bg-blood/5 group-hover:bg-blood/10 transition-colors" />
            <Lock className="w-6 h-6 text-blood" />
            <span className="text-2xl font-metal text-dirty-white group-hover:text-blood transition-colors">
              Accéder à plus de groupes (Premium)
            </span>
          </button>
        </div>

        {/* Donation Section */}
        <section className="metal-border p-12 bg-zinc-900/20 text-center relative overflow-hidden">
          <div className="relative z-10">
            <Heart className="w-12 h-12 text-blood mx-auto mb-6" />
            <h2 className="text-4xl mb-4">Soutenir l’underground</h2>
            <p className="text-steel font-mono uppercase tracking-widest mb-8 max-w-xl mx-auto">
              "Garde le metal vivant. Ton soutien permet à l'abîme de s'étendre."
            </p>
            <button 
              onClick={() => onPageChange('support')}
              className="px-8 py-3 border border-blood text-blood hover:bg-blood hover:text-white transition-all font-metal text-xl"
            >
              Faire un don
            </button>
          </div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-5">
            <Skull className="w-64 h-64 text-blood" />
          </div>
        </section>
      </div>

      <BandModal band={selectedBand} onClose={() => setSelectedBand(null)} />
    </div>
  );
}
