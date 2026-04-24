import { useState } from 'react';
import { motion } from 'motion/react';
import { Skull, Zap, Mic2, Users, ArrowRight } from 'lucide-react';
import GlitchText from '../components/GlitchText';
import GenreModal from '../components/GenreModal';
import { Page } from '../types';

interface HomeProps {
  onPageChange: (page: Page) => void;
}

export default function Home({ onPageChange }: HomeProps) {
  const [selectedGenre, setSelectedGenre] = useState<string | null>(null);

  return (
    <div className="flex flex-col">
      <GenreModal 
        genre={selectedGenre} 
        onClose={() => setSelectedGenre(null)} 
      />
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://res.cloudinary.com/dn4ouiabs/image/upload/v1775805885/c48f32f658fba015623531d705b023f4_hwjhme.webp" 
            alt="" 
            className="w-full h-full object-cover opacity-40 grayscale"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
        </div>

        <div className="relative z-10 text-center px-6 max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <GlitchText 
              text="PLONGE DANS LES ABÎMES DU METAL" 
              as="h1" 
              className="text-5xl md:text-7xl mb-6 leading-none" 
            />
            <p className="text-xl md:text-2xl text-dirty-white/80 font-sans tracking-wide mb-10 max-w-2xl mx-auto">
              Une expérience interactive. Explore, découvre, ressens.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <button 
                onClick={() => onPageChange('stories')}
                className="px-8 py-4 bg-blood text-white font-metal text-2xl hover:bg-red-700 transition-all transform hover:scale-105"
              >
                Explorer
              </button>
              <button 
                onClick={() => onPageChange('discoveries')}
                className="px-8 py-4 border border-dirty-white/30 text-dirty-white font-metal text-2xl hover:bg-dirty-white hover:text-black transition-all"
              >
                Lancer l’expérience
              </button>
            </div>
          </motion.div>
        </div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce opacity-50">
          <div className="w-px h-12 bg-blood" />
        </div>
      </section>

      {/* Realms Section */}
      <section className="py-24 px-6 bg-black relative">
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <motion.div 
            animate={{ 
              x: [0, 100, 0], 
              opacity: [0.1, 0.2, 0.1],
              scale: [1, 1.2, 1]
            }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="absolute -top-1/2 -left-1/4 w-full h-full bg-blood/10 blur-[150px] rounded-full"
          />
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="flex items-center gap-4 mb-12">
            <Skull className="text-blood w-8 h-8" />
            <h2 className="text-4xl md:text-6xl">Les Royaumes du Metal</h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
            {[
              { title: 'Death', desc: 'Brutalité pure et technique.', icon: Skull },
              { title: 'Black', desc: 'Atmosphère sombre et occulte.', icon: Zap },
              { title: 'Doom', desc: 'Lenteur et désespoir abyssal.', icon: Skull },
              { title: 'Thrash', desc: 'Vitesse et agression brute.', icon: Zap },
              { title: 'Heavy', desc: 'Les racines de l\'acier.', icon: Skull },
              { title: 'Metalcore', desc: 'L\'énergie moderne et hybride.', icon: Zap },
              { title: 'Progressive', desc: 'Complexité et exploration.', icon: Skull },
              { title: 'Grindcore', desc: 'Chaos et violence extrême.', icon: Zap },
            ].map((realm, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -10, scale: 1.02 }}
                onClick={() => setSelectedGenre(realm.title)}
                className="metal-border p-6 bg-zinc-900/50 cursor-pointer group"
              >
                <realm.icon className="w-8 h-8 text-blood mb-4 group-hover:scale-110 transition-transform" />
                <h3 className="text-xl mb-2 group-hover:text-blood transition-colors">{realm.title}</h3>
                <p className="text-steel text-xs mb-4 line-clamp-2">{realm.desc}</p>
                <div className="flex items-center gap-2 text-blood font-mono text-[10px] uppercase tracking-widest">
                  Explorer <ArrowRight className="w-3 h-3" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Donation Section */}
      <section className="py-24 px-6 bg-zinc-950 border-y border-blood/20 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20" />
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <div className="inline-block px-4 py-1 bg-blood text-white text-xs font-mono uppercase tracking-[0.3em] mb-8">
            Engagement Underground
          </div>
          <h2 className="text-4xl md:text-7xl mb-8 font-metal text-blood">SOUTENIR LA SCÈNE</h2>
          <p className="text-xl text-steel mb-12 font-sans italic">
            "Le metal vit grâce à ceux qui le soutiennent. Ici, tu ne consommes pas. Tu participes."
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {[
              { title: 'Artistes Émergents', desc: 'Tes dons financent la mise en avant de nouveaux talents.' },
              { title: 'Indépendance Totale', desc: 'Sans pub, sans algorithmes commerciaux, juste la passion.' },
              { title: 'Contenu Exclusif', desc: 'Aide-nous à produire des analyses et podcasts de qualité.' },
            ].map((item, i) => (
              <div key={i} className="p-8 metal-border bg-black/80 backdrop-blur-sm group hover:border-blood transition-colors">
                <h4 className="text-dirty-white font-metal text-2xl mb-3 group-hover:text-blood transition-colors">{item.title}</h4>
                <p className="text-xs text-steel font-mono uppercase tracking-widest">{item.desc}</p>
              </div>
            ))}
          </div>
          <button 
            onClick={() => onPageChange('support')}
            className="px-16 py-6 border-2 border-blood text-blood font-metal text-3xl hover:bg-blood hover:text-white transition-all transform hover:scale-110 shadow-[0_0_30px_rgba(139,0,0,0.3)]"
          >
            Faire une Offrande
          </button>
        </div>
      </section>

      {/* Interactive Experience Teaser */}
      <section className="py-24 px-6 bg-zinc-950 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-blood/5 blur-[120px] rounded-full" />
        
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl md:text-7xl mb-8">Expérience Interactive</h2>
            <ul className="space-y-6">
              {[
                'Navigation immersive dans les profondeurs',
                'Contenu cliquable et exploration libre',
                'Recommandations personnalisées par ADN musical',
                'Découvertes de scènes underground mondiales'
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-4">
                  <div className="mt-2 w-2 h-2 bg-blood rotate-45" />
                  <span className="text-lg text-dirty-white/70">{item}</span>
                </li>
              ))}
            </ul>
            <button 
              onClick={() => onPageChange('discoveries')}
              className="mt-12 group flex items-center gap-4 text-blood font-metal text-3xl hover:translate-x-4 transition-all"
            >
              Affiner mes goûts <ArrowRight className="w-8 h-8" />
            </button>
          </div>
          <div className="relative">
            <div className="aspect-square metal-border overflow-hidden rotate-3">
              <img 
                src="https://res.cloudinary.com/dn4ouiabs/image/upload/v1775805986/Slayer_Performing_at_Mayhem_fest_2009_ezkrkw.jpg" 
                alt="ADN Musical" 
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-8 -left-8 w-48 h-48 metal-border bg-black p-4 -rotate-6 hidden md:block">
              <div className="w-full h-full border border-blood/30 flex items-center justify-center text-center">
                <p className="font-metal text-xl">ADN MUSICAL</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Links */}
      <section className="py-24 px-6 bg-black">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="metal-border p-10 bg-gradient-to-br from-zinc-900 to-black group cursor-pointer" onClick={() => onPageChange('guardians')}>
            <div className="flex items-center gap-4 mb-6">
              <Mic2 className="text-blood w-10 h-10" />
              <h2 className="text-4xl">Podcasts Metal</h2>
            </div>
            <p className="text-steel mb-8">Interviews exclusives, analyses de scènes et plongées historiques dans le chaos sonore.</p>
            <span className="text-blood font-metal text-xl group-hover:underline">Écouter les épisodes</span>
          </div>

          <div className="metal-border p-10 bg-gradient-to-br from-zinc-900 to-black group cursor-pointer" onClick={() => onPageChange('guardians')}>
            <div className="flex items-center gap-4 mb-6">
              <Users className="text-blood w-10 h-10" />
              <h2 className="text-4xl">Experts Metal</h2>
            </div>
            <p className="text-steel mb-8">Les voix de l'underground : critiques, historiens et journalistes partagent leur vision.</p>
            <span className="text-blood font-metal text-xl group-hover:underline">Rencontrer les experts</span>
          </div>
        </div>
      </section>
    </div>
  );
}
