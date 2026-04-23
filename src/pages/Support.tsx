import { motion } from 'motion/react';
import { Skull, Zap, Heart, ArrowRight, Activity, Users, Trophy, Globe, Star } from 'lucide-react';
import { useState } from 'react';
import GlitchText from '../components/GlitchText';
import SupportModal from '../components/SupportModal';

const DONATION_AMOUNTS = ['2€', '5€', '10€', '20€', 'Libre'];

const SUPPORT_WALL = [
  { name: 'Xul_Overlord', amount: '50€', badge: 'Gardien du Chaos' },
  { name: 'MetalHead99', amount: '20€', badge: 'Supporter de l\'Ombre' },
  { name: 'Valkyrie_Rage', amount: '100€', badge: 'Légende de l\'Abîme' },
  { name: 'DoomBringer', amount: '5€', badge: 'Disciple' },
  { name: 'Void_Seeker', amount: '20€', badge: 'Supporter de l\'Ombre' },
];

const SUPPORTED_BANDS = [
  { name: 'Abyssal Void', genre: 'Blackened Death', country: 'Norvège' },
  { name: 'Necrotic Flesh', genre: 'Brutal Death', country: 'Brésil' },
  { name: 'Ethereal Echoes', genre: 'Atmospheric Black', country: 'Islande' },
  { name: 'Iron Tides', genre: 'Old School Heavy', country: 'Grèce' },
];

export default function Support() {
  const [modalState, setModalState] = useState<{
    isOpen: boolean;
    type: 'donation';
    amount?: string;
  }>({
    isOpen: false,
    type: 'donation'
  });

  const [customAmount, setCustomAmount] = useState('');

  return (
    <div className="min-h-screen pt-24 pb-24 px-6">
      <div className="max-w-7xl mx-auto">
        <header className="mb-20 text-center">
          <GlitchText text="SOUTENIR LA SCÈNE" as="h1" className="text-5xl md:text-8xl mb-6" />
          <p className="text-xl md:text-2xl text-dirty-white/80 font-metal tracking-widest uppercase max-w-3xl mx-auto leading-relaxed">
            “Le metal vit grâce à ceux qui le soutiennent. <br />
            <span className="text-blood">Ici, tu ne consommes pas. Tu participes.</span>”
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mb-32">
          {/* Donation Module */}
          <div className="lg:col-span-2 space-y-12">
            <section className="p-8 md:p-12 metal-border bg-zinc-900/30 relative overflow-hidden">
              <div className="relative z-10">
                <h2 className="text-3xl md:text-5xl mb-8 flex items-center gap-4 text-blood">
                  <Activity className="w-8 h-8" /> Faire une offrande
                </h2>
                
                <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
                  {DONATION_AMOUNTS.filter(a => a !== 'Libre').map((amount) => (
                    <button
                      key={amount}
                      onClick={() => setModalState({ isOpen: true, type: 'donation', amount })}
                      className="py-6 border border-steel/30 hover:border-blood hover:bg-blood/10 transition-all font-mono text-2xl group relative overflow-hidden"
                    >
                      <span className="relative z-10">{amount}</span>
                      <div className="absolute inset-0 bg-blood/5 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                    </button>
                  ))}
                  <div className="col-span-2 md:col-span-1 border border-steel/30 bg-zinc-900/50 p-2 flex items-center">
                    <input 
                      type="number" 
                      placeholder="Autre"
                      value={customAmount}
                      onChange={(e) => setCustomAmount(e.target.value)}
                      className="w-full bg-transparent border-none text-center text-xl font-mono focus:ring-0"
                    />
                  </div>
                </div>

                <button 
                  onClick={() => setModalState({ isOpen: true, type: 'donation', amount: customAmount ? `${customAmount}€` : 'Libre' })}
                  className="w-full py-6 bg-blood text-white font-metal text-3xl hover:bg-red-700 transition-all transform hover:scale-[1.01] active:scale-95 shadow-[0_0_30px_rgba(185,28,28,0.3)]"
                >
                  Soutenir l'Abîme
                </button>
              </div>
            </section>

            {/* Impact Section */}
            <section className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { title: "Groupes émergents", desc: "Financement direct pour la promotion de nouveaux talents.", icon: Users },
                { title: "Contenus exclusifs", desc: "Production de podcasts et analyses historiques poussées.", icon: Zap },
                { title: "Indépendance", desc: "Développement technique de la plateforme sans publicité.", icon: Globe },
              ].map((item, i) => (
                <div key={i} className="p-8 metal-border bg-black/50 border-white/5 hover:border-blood/30 transition-colors">
                  <item.icon className="w-10 h-10 text-blood mb-6" />
                  <h4 className="text-xl font-metal mb-4 text-dirty-white">{item.title}</h4>
                  <p className="text-xs text-steel leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </section>
          </div>

          {/* Sidebar: Leaderboard & Visual Impact */}
          <div className="space-y-12">
            {/* Monthly Goal */}
            <section className="p-8 metal-border bg-blood/5 border-blood/20 relative">
              <h3 className="text-xl font-metal mb-6 flex items-center gap-3">
                <Star className="w-5 h-5 text-blood" /> Objectif du mois
              </h3>
              <div className="space-y-4">
                <div className="flex justify-between text-xs font-mono uppercase text-steel">
                  <span>Soutenir 50 groupes</span>
                  <span className="text-blood">34/50</span>
                </div>
                <div className="h-2 bg-zinc-900 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    whileInView={{ width: '68%' }}
                    className="h-full bg-blood"
                  />
                </div>
                <p className="text-[10px] text-steel italic leading-tight">
                  "Si l'objectif est atteint, nous débloquons une analyse fleuve de 2h sur la scène norvégienne."
                </p>
              </div>
            </section>

            {/* Support Wall */}
            <section className="p-8 metal-border bg-zinc-950">
              <h3 className="text-xl font-metal mb-8 flex items-center gap-3 underline decoration-blood underline-offset-8">
                <Trophy className="w-5 h-5 text-blood" /> Mur des Soutiens
              </h3>
              <div className="space-y-6">
                {SUPPORT_WALL.map((supporter, i) => (
                  <div key={i} className="flex items-center justify-between border-b border-white/5 pb-4 last:border-0">
                    <div>
                      <p className="text-dirty-white font-mono text-sm">{supporter.name}</p>
                      <p className="text-[10px] text-blood uppercase tracking-widest">{supporter.badge}</p>
                    </div>
                    <span className="text-xl font-metal text-blood">{supporter.amount}</span>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>

        {/* Counterparts & Rewards */}
        <section className="mb-32">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-6xl mb-4 font-metal">Contreparties Symboliques</h2>
            <p className="text-steel font-mono uppercase text-sm">Chaque offrande laisse une trace indélébile</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { badge: "Disciple", threshold: "2€+", perks: ["Nom sur le mur", "Badge de base"] },
              { badge: "Supporter de l'Ombre", threshold: "10€+", perks: ["Badge animé", "Accès early access podcasts"] },
              { badge: "Gardien du Chaos", threshold: "50€+", perks: ["Rôle VIP Discord", "Vote sur les prochains thèmes"] },
              { badge: "Légende de l'Abîme", threshold: "100€+", perks: ["Dédicace vocale podcast", "T-shirt collector exclusif"] },
            ].map((reward, i) => (
              <div key={i} className="p-8 metal-border bg-zinc-900/40 relative group">
                <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-100 transition-opacity">
                  <Skull className="w-8 h-8 text-blood" />
                </div>
                <h4 className="text-2xl font-metal text-blood mb-2">{reward.badge}</h4>
                <p className="text-steel font-mono text-[10px] uppercase mb-6">{reward.threshold}</p>
                <ul className="space-y-3">
                  {reward.perks.map((perk, j) => (
                    <li key={j} className="text-xs text-dirty-white/60 flex items-center gap-2">
                      <div className="w-1 h-1 bg-blood rounded-full" /> {perk}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Supported Bands Spotlight */}
        <section className="p-12 md:p-20 metal-border bg-gradient-to-r from-zinc-950 via-zinc-900 to-zinc-950 text-center relative overflow-hidden">
          <div className="relative z-10 flex flex-col items-center">
            <h2 className="text-4xl md:text-7xl mb-12 font-metal tracking-tighter">Groupes soutenus par la communauté</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 w-full max-w-6xl mx-auto mb-16">
              {SUPPORTED_BANDS.map((band, i) => (
                <div key={i} className="p-6 bg-black/60 border border-white/10 hover:border-blood transition-all group">
                  <p className="text-blood font-mono text-[10px] uppercase mb-2">{band.genre}</p>
                  <h4 className="text-2xl mb-1">{band.name}</h4>
                  <p className="text-xs text-steel mb-6">{band.country}</p>
                  <button className="text-[10px] font-mono uppercase tracking-[0.3em] text-steel group-hover:text-blood transition-colors flex items-center gap-2 mx-auto">
                    Découvrir <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
              ))}
            </div>
            <p className="text-steel italic max-w-2xl mx-auto leading-relaxed">
              "Vos dons financent directement la mise en avant de ces artistes. Sans publicités, sans algorithmes commerciaux, juste la passion."
            </p>
          </div>

          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10 pointer-events-none" />
        </section>

        {/* Footer CTA */}
        <div className="mt-32 text-center">
          <p className="text-steel font-mono text-sm uppercase tracking-[0.3em] mb-8">L'abîme vous remerciera</p>
          <button 
            onClick={() => setModalState({ isOpen: true, type: 'donation', amount: 'Libre' })}
            className="group flex flex-col items-center gap-4 mx-auto text-blood hover:text-white transition-colors"
          >
            <Skull className="w-16 h-16 animate-pulse" />
            <span className="text-5xl md:text-7xl font-metal uppercase tracking-tighter">Soutenir le rituel</span>
            <ArrowRight className="w-12 h-12 rotate-90" />
          </button>
        </div>
      </div>

      <SupportModal 
        isOpen={modalState.isOpen}
        onClose={() => setModalState({ ...modalState, isOpen: false })}
        type="donation"
        amount={modalState.amount}
      />
    </div>
  );
}

