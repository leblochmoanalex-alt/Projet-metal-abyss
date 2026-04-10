import { motion, AnimatePresence } from 'motion/react';
import { X, Skull, Zap, Activity, Users, Globe, Clock } from 'lucide-react';

export interface GenreInfo {
  id: string;
  title: string;
  history: {
    origin: string;
    period: string;
    evolution: string;
  };
  style: {
    tempo: string;
    vocals: string;
    instrumentation: string;
  };
  specs: {
    atmosphere: string;
    themes: string;
    aesthetic: string;
  };
  bands: string[];
}

export const GENRES_DATA: Record<string, GenreInfo> = {
  'Death': {
    id: 'death',
    title: 'Death Metal — Brutalité pure et technique',
    history: {
      origin: 'États-Unis',
      period: 'Années 80',
      evolution: 'Apparu dans les années 80 aux États-Unis, le death metal pousse le thrash à l’extrême avec une brutalité et une technicité inédites.'
    },
    style: {
      tempo: 'Très rapide avec blast beats',
      vocals: 'Growls profonds',
      instrumentation: 'Guitares saturées'
    },
    specs: {
      atmosphere: 'Violence sonore',
      themes: 'Mort et macabre',
      aesthetic: 'Brutalité technique'
    },
    bands: ['Death', 'Morbid Angel', 'Cannibal Corpse', 'Obituary', 'Deicide']
  },
  'Black': {
    id: 'black',
    title: 'Black Metal — Atmosphère sombre et occulte',
    history: {
      origin: 'Scandinavie',
      period: 'Années 90',
      evolution: 'Né en Scandinavie dans les années 90, fortement marqué par une esthétique radicale et une idéologie sombre.'
    },
    style: {
      tempo: 'Rapide ou hypnotique',
      vocals: 'Voix criardes',
      instrumentation: 'Production volontairement crue'
    },
    specs: {
      atmosphere: 'Occultisme',
      themes: 'Nature, anti-religion',
      aesthetic: 'Sombre et radicale'
    },
    bands: ['Mayhem', 'Burzum', 'Darkthrone', 'Emperor', 'Immortal']
  },
  'Doom': {
    id: 'doom',
    title: 'Doom Metal — Lenteur et désespoir abyssal',
    history: {
      origin: 'Royaume-Uni',
      period: 'Années 70',
      evolution: 'Inspiré par Black Sabbath dans les années 70, il ralentit le tempo pour accentuer la lourdeur.'
    },
    style: {
      tempo: 'Très lent',
      vocals: 'Chant mélancolique',
      instrumentation: 'Riffs lourds'
    },
    specs: {
      atmosphere: 'Tristesse, fatalité',
      themes: 'Désespoir, introspection',
      aesthetic: 'Ambiance pesante'
    },
    bands: ['Candlemass', 'Electric Wizard', 'Saint Vitus', 'Pentagram', 'My Dying Bride']
  },
  'Thrash': {
    id: 'thrash',
    title: 'Thrash Metal — Vitesse et agression brute',
    history: {
      origin: 'États-Unis',
      period: 'Années 80',
      evolution: 'Né dans les années 80 avec une fusion entre punk hardcore et heavy metal.'
    },
    style: {
      tempo: 'Très rapide',
      vocals: 'Voix puissantes',
      instrumentation: 'Riffs agressifs'
    },
    specs: {
      atmosphere: 'Rébellion',
      themes: 'Société, guerre',
      aesthetic: 'Énergie brute'
    },
    bands: ['Metallica', 'Slayer', 'Megadeth', 'Anthrax', 'Exodus']
  },
  'Heavy': {
    id: 'heavy',
    title: 'Heavy Metal — Les racines de l’acier',
    history: {
      origin: 'Royaume-Uni',
      period: 'Années 70',
      evolution: 'Né dans les années 70, il constitue la base de tous les sous-genres métal.'
    },
    style: {
      tempo: 'Modéré à rapide',
      vocals: 'Voix puissantes',
      instrumentation: 'Solos iconiques'
    },
    specs: {
      atmosphere: 'Héroïsme',
      themes: 'Mythologie, liberté',
      aesthetic: 'Cuir et acier'
    },
    bands: ['Black Sabbath', 'Iron Maiden', 'Judas Priest', 'Motörhead', 'Dio']
  },
  'Metalcore': {
    id: 'metalcore',
    title: 'Metalcore — L’énergie moderne et hybride',
    history: {
      origin: 'États-Unis',
      period: 'Années 2000',
      evolution: 'Développé dans les années 2000, mélange entre hardcore et metal.'
    },
    style: {
      tempo: 'Variable',
      vocals: 'Alternance chant clair et scream',
      instrumentation: 'Breakdowns'
    },
    specs: {
      atmosphere: 'Intensité émotionnelle',
      themes: 'Émotions, luttes personnelles',
      aesthetic: 'Moderne et hybride'
    },
    bands: ['Killswitch Engage', 'As I Lay Dying', 'Parkway Drive', 'Architects', 'Bring Me The Horizon']
  },
  'Progressive': {
    id: 'progressive',
    title: 'Progressive Metal — Complexité et exploration',
    history: {
      origin: 'États-Unis / Europe',
      period: 'Années 80',
      evolution: 'Influencé par le rock progressif, il se développe dans les années 80.'
    },
    style: {
      tempo: 'Variable et complexe',
      vocals: 'Techniques',
      instrumentation: 'Structures longues'
    },
    specs: {
      atmosphere: 'Virtuosité',
      themes: 'Concepts philosophiques',
      aesthetic: 'Exploration sonore'
    },
    bands: ['Dream Theater', 'Opeth', 'Tool', 'Meshuggah', 'Porcupine Tree']
  },
  'Grindcore': {
    id: 'grindcore',
    title: 'Grindcore — Chaos et violence extrême',
    history: {
      origin: 'Royaume-Uni',
      period: 'Années 80',
      evolution: 'Né dans les années 80, mélange de hardcore punk et de death metal.'
    },
    style: {
      tempo: 'Ultra rapide',
      vocals: 'Cris inarticulés',
      instrumentation: 'Morceaux très courts'
    },
    specs: {
      atmosphere: 'Chaos sonore',
      themes: 'Critique sociale, politique',
      aesthetic: 'Violence extrême'
    },
    bands: ['Napalm Death', 'Brutal Truth', 'Carcass', 'Pig Destroyer', 'Terrorizer']
  }
};

interface GenreModalProps {
  genre: string | null;
  onClose: () => void;
}

export default function GenreModal({ genre, onClose }: GenreModalProps) {
  const data = genre ? GENRES_DATA[genre] : null;

  return (
    <AnimatePresence>
      {genre && data && (
        <div className="fixed inset-0 z-[150] flex items-center justify-center p-4 md:p-8">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/90 backdrop-blur-sm"
          />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative w-full max-w-4xl max-h-[90vh] bg-zinc-950 metal-border overflow-hidden flex flex-col"
          >
            {/* Header */}
            <div className="p-6 md:p-8 border-b border-blood/30 flex items-center justify-between bg-zinc-900/50">
              <div>
                <h2 className="text-3xl md:text-5xl font-metal text-blood leading-tight">{data.title}</h2>
              </div>
              <button 
                onClick={onClose}
                className="p-2 hover:bg-blood/20 text-steel hover:text-blood transition-all"
              >
                <X className="w-8 h-8" />
              </button>
            </div>

            {/* Content */}
            <div className="flex-grow overflow-y-auto p-6 md:p-10 space-y-12 custom-scrollbar">
              {/* History */}
              <section>
                <div className="flex items-center gap-3 mb-6">
                  <Globe className="w-6 h-6 text-blood" />
                  <h3 className="text-2xl font-metal uppercase tracking-widest">Naissance & Histoire</h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-4">
                    <div className="flex items-center gap-2 text-steel font-mono text-xs uppercase">
                      <span className="w-2 h-2 bg-blood rotate-45" /> Origine : {data.history.origin}
                    </div>
                    <div className="flex items-center gap-2 text-steel font-mono text-xs uppercase">
                      <span className="w-2 h-2 bg-blood rotate-45" /> Période : {data.history.period}
                    </div>
                  </div>
                  <p className="text-dirty-white/80 leading-relaxed italic">
                    "{data.history.evolution}"
                  </p>
                </div>
              </section>

              {/* Style */}
              <section className="grid grid-cols-1 md:grid-cols-2 gap-12">
                <div>
                  <div className="flex items-center gap-3 mb-6">
                    <Zap className="w-6 h-6 text-blood" />
                    <h3 className="text-2xl font-metal uppercase tracking-widest">Tempo & Style</h3>
                  </div>
                  <ul className="space-y-4">
                    <li className="flex flex-col">
                      <span className="text-[10px] font-mono text-steel uppercase tracking-widest">Vitesse</span>
                      <span className="text-dirty-white">{data.style.tempo}</span>
                    </li>
                    <li className="flex flex-col">
                      <span className="text-[10px] font-mono text-steel uppercase tracking-widest">Type de chant</span>
                      <span className="text-dirty-white">{data.style.vocals}</span>
                    </li>
                    <li className="flex flex-col">
                      <span className="text-[10px] font-mono text-steel uppercase tracking-widest">Instrumentation</span>
                      <span className="text-dirty-white">{data.style.instrumentation}</span>
                    </li>
                  </ul>
                </div>

                <div>
                  <div className="flex items-center gap-3 mb-6">
                    <Activity className="w-6 h-6 text-blood" />
                    <h3 className="text-2xl font-metal uppercase tracking-widest">Spécificités</h3>
                  </div>
                  <ul className="space-y-4">
                    <li className="flex flex-col">
                      <span className="text-[10px] font-mono text-steel uppercase tracking-widest">Ambiance</span>
                      <span className="text-dirty-white">{data.specs.atmosphere}</span>
                    </li>
                    <li className="flex flex-col">
                      <span className="text-[10px] font-mono text-steel uppercase tracking-widest">Thèmes</span>
                      <span className="text-dirty-white">{data.specs.themes}</span>
                    </li>
                    <li className="flex flex-col">
                      <span className="text-[10px] font-mono text-steel uppercase tracking-widest">Esthétique</span>
                      <span className="text-dirty-white">{data.specs.aesthetic}</span>
                    </li>
                  </ul>
                </div>
              </section>

              {/* Bands */}
              <section>
                <div className="flex items-center gap-3 mb-8">
                  <Users className="w-6 h-6 text-blood" />
                  <h3 className="text-2xl font-metal uppercase tracking-widest">Groupes Mascottes</h3>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                  {data.bands.map((band, i) => (
                    <div key={i} className="p-4 bg-zinc-900 border border-steel/10 text-center hover:border-blood/50 transition-all group">
                      <Skull className="w-6 h-6 text-steel group-hover:text-blood mx-auto mb-3 transition-colors" />
                      <span className="text-sm font-metal text-dirty-white group-hover:text-blood transition-colors">{band}</span>
                    </div>
                  ))}
                </div>
              </section>
            </div>

            {/* Footer decoration */}
            <div className="h-2 bg-gradient-to-r from-transparent via-blood to-transparent opacity-50" />
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
