import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Zap, Eye, Share2, Download, X } from 'lucide-react';
import GlitchText from '../components/GlitchText';

const ARTWORKS = [
  { id: 1, title: 'Abyssal Void', artist: 'Mark Riddick', url: 'https://res.cloudinary.com/dn4ouiabs/image/upload/v1775807229/2e2bbbbe6db4d29acf5df7928b3398e7_stm6pm.jpg' },
  { id: 2, title: 'Necrotic Flesh', artist: 'Dan Seagrave', url: 'https://res.cloudinary.com/dn4ouiabs/image/upload/v1775807063/9963725cbfcc199acf8e4ef31b1a75e3_plqbdy.jpg' },
  { id: 3, title: 'Occult Ritual', artist: 'Paolo Girardi', url: 'https://res.cloudinary.com/dn4ouiabs/image/upload/v1775807069/193e6f3b7f2a251a7bc757f2f2ea755d_pvjlmd.jpg' },
  { id: 4, title: 'Cosmic Horror', artist: 'Eliran Kantor', url: 'https://res.cloudinary.com/dn4ouiabs/image/upload/v1775807149/21c9872b1d9b8e752e49ff81fcbda01a_xzappq.jpg' },
  { id: 5, title: 'Ancient Evil', artist: 'Joe Petagno', url: 'https://res.cloudinary.com/dn4ouiabs/image/upload/v1775807073/782a14ebe53e5d8c58835bdd543f38c0_fubpqu.jpg' },
  { id: 6, title: 'Dystopian Ruin', artist: 'Wes Benscoter', url: 'https://res.cloudinary.com/dn4ouiabs/image/upload/v1775807235/0711ea9793f6820c26a83051d9e09080_xvx9rz.jpg' },
];

export default function Inspirations() {
  const [selectedArt, setSelectedArt] = useState<typeof ARTWORKS[0] | null>(null);

  return (
    <div className="min-h-screen pt-24 pb-24 px-6">
      <div className="max-w-7xl mx-auto">
        <header className="mb-20">
          <GlitchText text="VISIONS DE L'OUTRE-TOMBE" as="h1" className="text-5xl md:text-8xl mb-4" />
          <p className="text-steel font-mono tracking-widest uppercase">Artworks, esthétique et univers visuels underground</p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {ARTWORKS.map((art, i) => (
            <motion.div
              key={art.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="group relative cursor-pointer"
              onClick={() => setSelectedArt(art)}
            >
              <div className="aspect-[4/5] metal-border overflow-hidden bg-zinc-900">
                <img 
                  src={art.url} 
                  alt={art.title} 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700"
                  referrerPolicy="no-referrer"
                />
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-8">
                  <div className="flex gap-4 mb-6">
                    <div className="p-3 bg-blood text-white rounded-full">
                      <Eye className="w-5 h-5" />
                    </div>
                  </div>
                  <h3 className="text-3xl mb-1">{art.title}</h3>
                  <p className="text-blood font-mono text-xs uppercase tracking-widest">Artist: {art.artist}</p>
                </div>
              </div>
              
              <div className="mt-4 flex justify-between items-center">
                <span className="text-steel font-mono text-[10px] uppercase tracking-tighter">Ref: #00{art.id}</span>
                <Zap className="w-4 h-4 text-blood opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            </motion.div>
          ))}
        </div>

        <AnimatePresence>
          {selectedArt && (
            <div className="fixed inset-0 z-[110] flex items-center justify-center p-6">
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedArt(null)}
                className="absolute inset-0 bg-black/95 backdrop-blur-md" 
              />
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="relative z-[120] w-full max-w-4xl bg-zinc-950 metal-border overflow-hidden"
              >
                <button 
                  onClick={() => setSelectedArt(null)}
                  className="absolute top-6 right-6 text-white hover:text-blood transition-colors z-10"
                >
                  <X className="w-8 h-8" />
                </button>

                <div className="flex flex-col md:flex-row">
                  <div className="md:w-2/3 bg-black">
                    <img 
                      src={selectedArt.url} 
                      alt={selectedArt.title} 
                      className="w-full h-full object-contain max-h-[70vh]"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="md:w-1/3 p-8 md:p-12 flex flex-col justify-center">
                    <h2 className="text-4xl md:text-5xl mb-2 text-blood font-metal">{selectedArt.title}</h2>
                    <p className="text-xl text-dirty-white/80 font-mono uppercase tracking-widest mb-8">Artist: {selectedArt.artist}</p>
                    
                    <div className="space-y-6 mb-10">
                      <p className="text-dirty-white/70 leading-relaxed italic">
                        Une œuvre emblématique explorant les thèmes de la décomposition, du vide abyssal et de l'horreur cosmique.
                      </p>
                    </div>

                    <div className="flex flex-col gap-4">
                      <button className="w-full py-4 bg-blood text-white font-metal text-2xl hover:bg-red-700 transition-all flex items-center justify-center gap-3">
                        <Download className="w-6 h-6" /> Télécharger (4K)
                      </button>
                      <button className="w-full py-4 border border-steel/50 text-dirty-white font-metal text-2xl hover:bg-dirty-white hover:text-black transition-all flex items-center justify-center gap-3">
                        <Share2 className="w-6 h-6" /> Partager
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

        <section className="mt-32 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="metal-border p-12 bg-zinc-900/50">
            <h2 className="text-4xl mb-6">L'Esthétique Brutale</h2>
            <p className="text-dirty-white/70 leading-relaxed mb-8">
              L'art du metal extrême ne se contente pas d'illustrer la musique ; il crée un monde. Des paysages dystopiques de Dan Seagrave aux visions anatomiques de Mark Riddick, chaque coup de pinceau renforce l'oppression sonore.
            </p>
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 border border-steel/20">
                <p className="text-blood font-metal text-2xl">LOGOS</p>
                <p className="text-xs text-steel uppercase font-mono">Symétrie & Chaos</p>
              </div>
              <div className="p-4 border border-steel/20">
                <p className="text-blood font-metal text-2xl">PALETTES</p>
                <p className="text-xs text-steel uppercase font-mono">Monochrome & Sang</p>
              </div>
            </div>
          </div>
          <div className="relative aspect-video metal-border overflow-hidden">
             <img 
              src="https://res.cloudinary.com/dn4ouiabs/image/upload/v1775807369/38b8dab4d6fbe7d26d070401271d8abb_bo34z6.jpg" 
              alt="Art Detail" 
              className="w-full h-full object-cover grayscale"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-blood/10 mix-blend-overlay" />
          </div>
        </section>
      </div>
    </div>
  );
}
