import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Clock, History, Skull, ArrowRight, X } from 'lucide-react';
import { STORIES } from '../constants';
import GlitchText from '../components/GlitchText';
import { Story, Page } from '../types';

interface StoriesProps {
  onPageChange: (page: Page) => void;
}

export default function Stories({ onPageChange }: StoriesProps) {
  const [selectedStory, setSelectedStory] = useState<Story | null>(null);

  return (
    <div className="min-h-screen pt-24 pb-24 px-6">
      <div className="max-w-4xl mx-auto">
        <header className="mb-20 text-center">
          <GlitchText text="LES CHRONIQUES DU CHAOS" as="h1" className="text-5xl md:text-8xl mb-4" />
          <p className="text-steel font-mono tracking-widest uppercase">L'évolution de la brutalité à travers les âges</p>
        </header>

        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-blood via-steel to-transparent -translate-x-1/2 hidden md:block" />

          <div className="space-y-24">
            {STORIES.map((story, i) => (
              <motion.div
                key={story.id}
                initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className={`relative flex flex-col md:flex-row items-center gap-8 ${
                  i % 2 === 0 ? 'md:flex-row-reverse' : ''
                }`}
              >
                {/* Year Marker */}
                <div className="absolute left-0 md:left-1/2 top-0 -translate-x-1/2 z-10 hidden md:block">
                  <div className="w-12 h-12 bg-black border-2 border-blood rotate-45 flex items-center justify-center">
                    <span className="font-metal text-blood -rotate-45 text-xl">{story.year}</span>
                  </div>
                </div>

                <div className="w-full md:w-1/2">
                  <div 
                    onClick={() => setSelectedStory(story)}
                    className="metal-border p-8 bg-zinc-900/50 hover:bg-zinc-900 transition-colors group cursor-pointer"
                  >
                    <div className="flex items-center gap-4 mb-4 md:hidden">
                      <div className="w-10 h-10 bg-blood flex items-center justify-center">
                        <span className="font-metal text-white text-xl">{story.year}</span>
                      </div>
                      <h2 className="text-3xl">{story.title}</h2>
                    </div>
                    <h2 className="text-3xl mb-4 hidden md:block group-hover:text-blood transition-colors">{story.title}</h2>
                    <p className="text-dirty-white/70 leading-relaxed mb-6 font-sans line-clamp-3">
                      {story.content}
                    </p>
                    <button className="flex items-center gap-2 text-blood font-mono text-xs uppercase tracking-widest hover:translate-x-2 transition-transform">
                      Approfondir <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                
                <div className="w-full md:w-1/2 flex justify-center">
                  <div className="w-full max-w-sm aspect-video metal-border overflow-hidden opacity-50 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-700">
                    <img 
                      src={story.image || `https://picsum.photos/seed/${story.id}/800/450`} 
                      alt={story.title}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <AnimatePresence>
          {selectedStory && (
            <div className="fixed inset-0 z-[110] flex items-center justify-center p-6">
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedStory(null)}
                className="absolute inset-0 bg-black/90 backdrop-blur-sm" 
              />
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="relative z-[120] w-full max-w-2xl bg-zinc-950 metal-border p-8 md:p-12"
              >
                <button 
                  onClick={() => setSelectedStory(null)}
                  className="absolute top-4 right-4 text-steel hover:text-blood transition-colors"
                >
                  <X className="w-8 h-8" />
                </button>

                <div className="mb-8">
                  <span className="inline-block px-3 py-1 bg-blood text-white text-xl font-metal mb-4">
                    {selectedStory.year}
                  </span>
                  <h2 className="text-4xl md:text-6xl text-blood font-metal">{selectedStory.title}</h2>
                </div>

                <div className="aspect-video w-full metal-border mb-8 overflow-hidden">
                  <img 
                    src={selectedStory.image || `https://picsum.photos/seed/${selectedStory.id}/800/450`} 
                    alt={selectedStory.title} 
                    className="w-full h-full object-cover grayscale"
                    referrerPolicy="no-referrer"
                  />
                </div>

                <div className="space-y-6 text-dirty-white/80 leading-relaxed font-sans">
                  <p className="text-xl italic border-l-4 border-blood pl-6 py-2">
                    {selectedStory.content}
                  </p>
                  <p>
                    Cette période a marqué un tournant décisif dans l'histoire de la musique extrême. L'innovation technique, couplée à une volonté farouche de repousser les limites de la brutalité, a donné naissance à des chefs-d'œuvre qui continuent d'influencer les musiciens aujourd'hui.
                  </p>
                </div>

                <button 
                  onClick={() => setSelectedStory(null)}
                  className="mt-10 w-full py-4 bg-blood text-white font-metal text-2xl hover:bg-red-700 transition-all"
                >
                  Fermer la chronique
                </button>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

        <section className="mt-32 p-12 metal-border bg-blood/5 text-center">
          <History className="w-16 h-16 text-blood mx-auto mb-6" />
          <h2 className="text-4xl mb-4">L'Histoire continue...</h2>
          <p className="text-steel max-w-xl mx-auto mb-8">
            Chaque jour, de nouveaux groupes repoussent les limites. Explorez les scènes actuelles pour voir comment l'héritage perdure.
          </p>
          <button 
            onClick={() => onPageChange('discoveries')}
            className="px-10 py-4 bg-blood text-white font-metal text-2xl hover:bg-red-700 transition-all font-metal"
          >
            Voir les scènes actuelles
          </button>
        </section>
      </div>
    </div>
  );
}
