import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Users, Book, MessageSquare, ArrowRight, Skull, X } from 'lucide-react';
import { EXPERTS } from '../constants';
import GlitchText from '../components/GlitchText';

import { Page } from '../types';

interface ExpertsProps {
  onPageChange: (page: Page) => void;
}

export default function Experts({ onPageChange }: ExpertsProps) {
  const [selectedAnalysis, setSelectedAnalysis] = useState<{ title: string, author: string } | null>(null);

  return (
    <>
      <header className="mb-20">
        <GlitchText text="LES GARDIENS DU TEMPLE" as="h1" className="text-5xl md:text-8xl mb-4" />
        <p className="text-steel font-mono tracking-widest uppercase">Critiques, historiens et journalistes de l'extrême</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {EXPERTS.map((expert, i) => (
            <motion.div
              key={expert.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="metal-border bg-zinc-900/40 p-8 flex flex-col group"
            >
              <div className="relative w-32 h-32 mx-auto mb-8">
                <div className="absolute inset-0 border-2 border-blood rotate-45 group-hover:rotate-90 transition-transform duration-500" />
                <div className="absolute inset-2 bg-zinc-800 flex items-center justify-center">
                  <Users className="w-12 h-12 text-steel group-hover:text-blood transition-colors" />
                </div>
              </div>

              <div className="text-center mb-8">
                <h2 className="text-3xl mb-1 group-hover:text-blood transition-colors">{expert.name}</h2>
                <p className="text-blood font-mono text-xs uppercase tracking-widest mb-4">{expert.role}</p>
                <div className="inline-block px-3 py-1 bg-zinc-950 border border-steel/30 text-[10px] text-steel font-mono uppercase">
                  Spécialité : {expert.specialty}
                </div>
              </div>

              <p className="text-dirty-white/70 text-center mb-10 flex-grow italic">
                "{expert.bio}"
              </p>

              <div className="space-y-4">
                <button 
                  onClick={() => onPageChange('support')}
                  className="w-full py-3 bg-zinc-800 hover:bg-blood transition-all flex items-center justify-center gap-3 font-metal text-xl"
                >
                  <Book className="w-5 h-5" /> Lire analyses complètes (Premium)
                </button>
                <button className="w-full py-3 border border-steel/30 hover:border-blood transition-all flex items-center justify-center gap-3 font-metal text-xl">
                  <MessageSquare className="w-5 h-5" /> Contacter
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        <section className="mt-32">
          <div className="flex items-center gap-4 mb-12">
            <Skull className="text-blood w-8 h-8" />
            <h2 className="text-4xl">Analyses Récentes</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              { title: 'La Dissonance comme Arme', author: 'Albert Mudrian', date: '02 Avril 2026' },
              { title: 'L\'évolution du son HM-2', author: 'Daniel Ekeroth', date: '28 Mars 2026' },
              { title: 'La scène Death de Singapour', author: 'Dom Lawson', date: '20 Mars 2026' },
              { title: 'Le retour du Old School', author: 'Albert Mudrian', date: '15 Mars 2026' },
            ].map((article, i) => (
              <motion.div
                key={i}
                whileHover={{ x: 10 }}
                onClick={() => setSelectedAnalysis(article)}
                className="metal-border p-8 bg-zinc-950 flex justify-between items-center group cursor-pointer"
              >
                <div>
                  <p className="text-[10px] text-steel font-mono uppercase mb-2">{article.date} • Par {article.author}</p>
                  <h3 className="text-2xl group-hover:text-blood transition-colors">{article.title}</h3>
                </div>
                <ArrowRight className="w-6 h-6 text-blood opacity-0 group-hover:opacity-100 transition-all" />
              </motion.div>
            ))}
          </div>
        </section>

        <AnimatePresence>
          {selectedAnalysis && (
            <div className="fixed inset-0 z-[110] flex items-center justify-center p-6">
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedAnalysis(null)}
                className="absolute inset-0 bg-black/90 backdrop-blur-sm" 
              />
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 50 }}
                className="relative z-[120] w-full max-w-2xl bg-zinc-950 metal-border p-8 md:p-12 max-h-[80vh] overflow-y-auto custom-scrollbar"
              >
                <button 
                  onClick={() => setSelectedAnalysis(null)}
                  className="absolute top-4 right-4 text-steel hover:text-blood transition-colors"
                >
                  <X className="w-8 h-8" />
                </button>

                <div className="mb-8 border-b border-steel/20 pb-6">
                  <p className="text-blood font-mono text-xs uppercase tracking-widest mb-2">Analyse Exclusive</p>
                  <h2 className="text-4xl md:text-5xl text-dirty-white font-metal mb-2">{selectedAnalysis.title}</h2>
                  <p className="text-steel font-mono text-sm uppercase">Par {selectedAnalysis.author}</p>
                </div>

                <div className="space-y-6 text-dirty-white/80 leading-relaxed font-sans">
                  <p>
                    L'underground n'est pas seulement un lieu géographique, c'est un état d'esprit. Dans cette analyse poussée, nous explorons comment les structures harmoniques non conventionnelles et l'utilisation de la dissonance ont redéfini les frontières de l'extrême.
                  </p>
                  <p>
                    De la scène de Tampa aux forêts norvégiennes, l'évolution technique a permis aux musiciens d'exprimer des concepts de plus en plus complexes, mêlant horreur viscérale et réflexion philosophique.
                  </p>
                  <p className="border-l-4 border-blood pl-6 italic text-dirty-white py-2">
                    "La musique extrême est le miroir de nos peurs les plus profondes, mais aussi le catalyseur de notre catharsis collective."
                  </p>
                  <p>
                    En conclusion, l'avenir du metal extrême réside dans sa capacité à se réinventer sans trahir ses racines brutales. Les nouvelles technologies de production offrent des possibilités infinies, mais l'âme de cette musique restera toujours ancrée dans l'obscurité et la sincérité.
                  </p>
                </div>

                <button 
                  onClick={() => setSelectedAnalysis(null)}
                  className="mt-10 w-full py-4 bg-blood text-white font-metal text-2xl hover:bg-red-700 transition-all"
                >
                  Fermer l'analyse
                </button>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

        <div className="mt-24 p-12 metal-border bg-gradient-to-r from-zinc-900 via-black to-zinc-900 text-center">
          <h2 className="text-4xl mb-6">Rejoindre le Cercle</h2>
          <p className="text-steel max-w-2xl mx-auto mb-10">
            Vous êtes un expert de la scène metal ? Vous souhaitez partager vos analyses et critiques avec la communauté Metal Abyss ?
          </p>
          <button className="px-10 py-4 border border-blood text-blood font-metal text-2xl hover:bg-blood hover:text-white transition-all">
            Soumettre une candidature
          </button>
        </div>
    </>
  );
}
