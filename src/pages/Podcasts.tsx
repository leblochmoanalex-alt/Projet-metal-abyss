import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mic2, Play, Clock, Share2, Filter, Pause, X, SkipForward, SkipBack, Volume2 } from 'lucide-react';
import { PODCASTS } from '../constants';
import GlitchText from '../components/GlitchText';
import { Podcast, Page } from '../types';

interface PodcastsProps {
  onPageChange: (page: Page) => void;
}

export default function Podcasts({ onPageChange }: PodcastsProps) {
  const [playingPodcast, setPlayingPodcast] = useState<Podcast | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const handlePlay = (podcast: Podcast) => {
    setPlayingPodcast(podcast);
    setIsPlaying(true);
  };

  return (
    <>
      <header className="mb-20">
        <GlitchText text="RADIO UNDERGROUND" as="h1" className="text-5xl md:text-8xl mb-4" />
        <p className="text-steel font-mono tracking-widest uppercase">Analyses, interviews et rituels sonores</p>
      </header>

      <div className="flex flex-col lg:flex-row gap-12">
        {/* Featured Podcast */}
        <div className="lg:w-2/3">
          <div className="metal-border p-8 md:p-12 bg-gradient-to-br from-zinc-900 to-black relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-4">
              <span className="px-3 py-1 bg-blood text-white text-[10px] font-mono uppercase tracking-widest">Dernier Épisode</span>
            </div>
            
            <div className="relative z-10">
              <p className="text-blood font-mono text-xs uppercase tracking-[0.3em] mb-4">Saison 04 • Épisode 12</p>
              <h2 className="text-4xl md:text-6xl mb-6 group-hover:text-blood transition-colors">L'Héritage de Chuck Schuldiner</h2>
              <p className="text-dirty-white/70 text-lg mb-10 max-w-xl leading-relaxed">
                Une plongée profonde dans la discographie de Death et l'impact durable du "Godfather of Death Metal" sur la scène technique moderne.
              </p>
              
              <div className="flex flex-wrap gap-6 items-center">
                <button 
                  onClick={() => handlePlay({ id: 'featured', title: "L'Héritage de Chuck Schuldiner", category: 'Analysis', duration: '74 min', description: '' })}
                  className="px-8 py-4 bg-blood text-white font-metal text-2xl hover:bg-red-700 transition-all flex items-center gap-3"
                >
                  {playingPodcast?.id === 'featured' && isPlaying ? <Pause className="w-6 h-6 fill-current" /> : <Play className="w-6 h-6 fill-current" />}
                  Écouter
                </button>
                <div className="flex items-center gap-4 text-steel font-mono text-sm uppercase">
                  <Clock className="w-5 h-5" /> 74 min
                </div>
                <button className="p-4 border border-steel/30 text-steel hover:text-blood transition-colors">
                  <Share2 className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-blood/5 rounded-full blur-[100px] group-hover:bg-blood/10 transition-all" />
          </div>

          <div className="mt-16 space-y-8">
            <div className="flex items-center justify-between border-b border-steel/20 pb-4">
              <h3 className="text-3xl">Épisodes Récents</h3>
              <button className="flex items-center gap-2 text-steel font-mono text-xs uppercase hover:text-blood transition-colors">
                <Filter className="w-4 h-4" /> Filtrer
              </button>
            </div>

            <div className="grid grid-cols-1 gap-4">
              {PODCASTS.map((podcast) => (
                <motion.div 
                  key={podcast.id}
                  whileHover={{ x: 10 }}
                  onClick={() => handlePlay(podcast)}
                  className={`metal-border p-6 flex items-center gap-6 group cursor-pointer transition-colors ${
                    playingPodcast?.id === podcast.id ? 'bg-blood/10 border-blood/50' : 'bg-zinc-900/30'
                  }`}
                >
                  <div className="w-16 h-16 bg-zinc-800 flex items-center justify-center metal-border group-hover:border-blood transition-colors">
                    <Mic2 className={`w-8 h-8 transition-colors ${playingPodcast?.id === podcast.id ? 'text-blood' : 'text-steel group-hover:text-blood'}`} />
                  </div>
                  <div className="flex-grow">
                    <div className="flex items-center gap-3 mb-1">
                      <span className="text-[10px] font-mono text-blood uppercase">{podcast.category}</span>
                      <span className="text-[10px] font-mono text-steel uppercase">• {podcast.duration}</span>
                    </div>
                    <h4 className={`text-2xl transition-colors ${playingPodcast?.id === podcast.id ? 'text-blood' : 'group-hover:text-blood'}`}>{podcast.title}</h4>
                  </div>
                  {playingPodcast?.id === podcast.id && isPlaying ? <Pause className="w-6 h-6 text-blood" /> : <Play className="w-6 h-6 text-steel group-hover:text-blood transition-colors" />}
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="lg:w-1/3 space-y-12">
          <div className="metal-border p-8 bg-zinc-950">
            <h3 className="text-2xl mb-6">Catégories</h3>
            <div className="space-y-4">
              {['Histoire', 'Analyse Technique', 'Interviews', 'Scènes Locales', 'Matériel'].map(cat => (
                <button key={cat} className="w-full flex justify-between items-center group">
                  <span className="text-steel font-mono text-sm uppercase group-hover:text-dirty-white transition-colors">{cat}</span>
                  <span className="text-blood font-mono text-xs">12</span>
                </button>
              ))}
            </div>
          </div>

          <div className="metal-border p-8 bg-blood/5 border-blood/20">
            <h3 className="text-2xl mb-4 text-blood">Soutenir le Podcast</h3>
            <p className="text-sm text-steel mb-6">Accédez aux épisodes en avant-première et aux analyses bonus en devenant membre Premium.</p>
            <button 
              onClick={() => onPageChange('support')}
              className="w-full py-3 bg-blood text-white font-metal text-xl hover:bg-red-700 transition-all"
            >
              Débloquer contenu exclusif
            </button>
          </div>
        </div>
      </div>

      {/* Now Playing Bar */}
      <AnimatePresence>
        {playingPodcast && (
          <motion.div
            initial={{ y: 100 }}
            animate={{ y: 0 }}
            exit={{ y: 100 }}
            className="fixed bottom-0 left-0 w-full z-[100] bg-black/95 backdrop-blur-lg border-t border-blood/30 p-4 md:p-6"
          >
            <div className="max-w-7xl mx-auto flex items-center gap-6">
              <div className="hidden md:flex items-center gap-4 w-1/3">
                <div className="w-12 h-12 bg-blood flex items-center justify-center shrink-0">
                  <Mic2 className="w-6 h-6 text-white" />
                </div>
                <div className="overflow-hidden">
                  <p className="text-dirty-white font-metal text-lg truncate">{playingPodcast.title}</p>
                  <p className="text-steel font-mono text-[10px] uppercase tracking-widest">{playingPodcast.category}</p>
                </div>
              </div>

              <div className="flex-grow flex flex-col items-center gap-2">
                <div className="flex items-center gap-6">
                  <button className="text-steel hover:text-blood transition-colors"><SkipBack className="w-5 h-5" /></button>
                  <button 
                    onClick={() => setIsPlaying(!isPlaying)}
                    className="w-12 h-12 bg-blood rounded-full flex items-center justify-center text-white hover:scale-110 transition-transform"
                  >
                    {isPlaying ? <Pause className="w-6 h-6 fill-current" /> : <Play className="w-6 h-6 fill-current ml-1" />}
                  </button>
                  <button className="text-steel hover:text-blood transition-colors"><SkipForward className="w-5 h-5" /></button>
                </div>
                <div className="w-full max-w-md flex items-center gap-3">
                  <span className="text-[10px] text-steel font-mono">12:45</span>
                  <div className="flex-grow h-1 bg-zinc-800 relative overflow-hidden">
                    <motion.div 
                      animate={{ width: isPlaying ? '100%' : '30%' }}
                      transition={{ duration: 300, ease: "linear" }}
                      className="absolute top-0 left-0 h-full bg-blood" 
                    />
                  </div>
                  <span className="text-[10px] text-steel font-mono">{playingPodcast.duration}</span>
                </div>
              </div>

              <div className="hidden md:flex items-center justify-end gap-4 w-1/3">
                <Volume2 className="w-5 h-5 text-steel" />
                <div className="w-24 h-1 bg-zinc-800 relative">
                  <div className="absolute top-0 left-0 h-full w-2/3 bg-steel" />
                </div>
                <button onClick={() => setPlayingPodcast(null)} className="ml-4 text-steel hover:text-blood transition-colors">
                  <X className="w-6 h-6" />
                </button>
              </div>
              
              <button onClick={() => setPlayingPodcast(null)} className="md:hidden text-steel hover:text-blood transition-colors">
                <X className="w-6 h-6" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
