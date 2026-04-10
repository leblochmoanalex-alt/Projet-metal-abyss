import { motion } from 'motion/react';
import { Skull, Zap, Activity, BarChart3, Info } from 'lucide-react';
import { useUserProfile } from '../hooks/useUserProfile';
import GlitchText from '../components/GlitchText';

export default function ADN() {
  const { profile, getTopGenres } = useUserProfile();
  const topGenres = getTopGenres();

  return (
    <>
      <header className="mb-20">
        <GlitchText text="MON ADN MUSICAL" as="h1" className="text-5xl md:text-8xl mb-4" />
        <p className="text-steel font-mono tracking-widest uppercase">Analyse de ton empreinte dans l'abîme</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        {/* Summary Card */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="metal-border p-12 bg-zinc-900/30 backdrop-blur-md relative overflow-hidden"
        >
          <div className="relative z-10">
            <Skull className="w-16 h-16 text-blood mb-8" />
            <h2 className="text-4xl mb-6">Profil de l'Ombre</h2>
            
            <div className="space-y-8">
              <div>
                <p className="text-steel font-mono text-xs uppercase tracking-widest mb-4">Tu aimes surtout :</p>
                <div className="flex flex-wrap gap-3">
                  {topGenres.length > 0 ? topGenres.map((genre, i) => (
                    <span key={genre} className="px-4 py-2 bg-blood/10 border border-blood/30 text-blood font-metal text-xl">
                      {genre}
                    </span>
                  )) : (
                    <span className="text-steel italic">Aucune donnée pour le moment. Swipe pour commencer !</span>
                  )}
                </div>
              </div>

              <div className="p-6 bg-black/40 border border-steel/20 italic text-dirty-white/80 leading-relaxed">
                {topGenres.length > 0 ? (
                  `"Votre ADN révèle une prédilection pour le ${topGenres[0]}. Votre esprit résonne avec les fréquences les plus sombres de l'underground."`
                ) : (
                  `"L'abîme attend votre premier signal. Commencez votre voyage pour définir votre essence."`
                )}
              </div>
            </div>
          </div>

          {/* Background Decoration */}
          <div className="absolute top-0 right-0 p-8 opacity-5">
            <Activity className="w-64 h-64 text-blood" />
          </div>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="metal-border p-8 bg-zinc-950"
          >
            <div className="flex items-center gap-4 mb-6">
              <Zap className="w-6 h-6 text-blood" />
              <h3 className="text-2xl">Énergie</h3>
            </div>
            <div className="relative h-4 bg-zinc-900 border border-steel/20 rounded-full overflow-hidden mb-4">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: `${profile.energy}%` }}
                className="absolute top-0 left-0 h-full bg-blood"
              />
            </div>
            <div className="flex justify-between text-[10px] font-mono text-steel uppercase tracking-widest">
              <span>Low</span>
              <span>{profile.energy}%</span>
              <span>High</span>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="metal-border p-8 bg-zinc-950"
          >
            <div className="flex items-center gap-4 mb-6">
              <BarChart3 className="w-6 h-6 text-blood" />
              <h3 className="text-2xl">Moods</h3>
            </div>
            <div className="space-y-4">
              {Object.entries(profile.moods).sort(([,a], [,b]) => (b as number) - (a as number)).slice(0, 3).map(([mood, score]) => (
                <div key={mood}>
                  <div className="flex justify-between text-[10px] font-mono text-steel uppercase mb-1">
                    <span>{mood}</span>
                    <span>{score as number} pts</span>
                  </div>
                  <div className="h-1 bg-zinc-900 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${Math.min(100, score as number)}%` }}
                      className="h-full bg-steel"
                    />
                  </div>
                </div>
              ))}
              {Object.keys(profile.moods).length === 0 && <p className="text-steel text-xs italic">En attente de données...</p>}
            </div>
          </motion.div>

          <div className="md:col-span-2 metal-border p-8 bg-blood/5 border-blood/20">
            <div className="flex items-start gap-4">
              <Info className="w-6 h-6 text-blood shrink-0 mt-1" />
              <div>
                <h3 className="text-xl mb-2 text-blood">Comment ça marche ?</h3>
                <p className="text-sm text-steel leading-relaxed">
                  Chaque interaction dans la section <span className="text-dirty-white">Swipe</span> affine votre profil. Un Like renforce les caractéristiques de l'artiste, tandis qu'un Skip les diminue. Votre ADN est utilisé pour personnaliser vos suggestions et vos découvertes.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
