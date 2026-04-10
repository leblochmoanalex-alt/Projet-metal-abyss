import { motion } from 'motion/react';
import { Skull, Zap, Shield, Crown, Heart, ArrowRight } from 'lucide-react';
import { useState } from 'react';
import GlitchText from '../components/GlitchText';
import SupportModal from '../components/SupportModal';

const TIERS = [
  {
    id: 'free',
    name: 'Gratuite',
    price: '0€',
    icon: Skull,
    features: [
      'Accès aux découvertes de base',
      'Accès limité aux suggestions',
      'Podcasts standards'
    ],
    buttonText: 'Actuel',
    isPremium: false
  },
  {
    id: 'disciple',
    name: 'Disciple de l\'Ombre',
    price: '4.99€/mois',
    icon: Shield,
    features: [
      'Recommandations avancées (ADN)',
      'Accès complet aux fiches groupes',
      'Accès anticipé underground',
      'Podcasts exclusifs'
    ],
    buttonText: 'Rejoindre',
    isPremium: true,
    highlight: true
  },
  {
    id: 'architect',
    name: 'Architecte du Chaos',
    price: '9.99€/mois',
    icon: Crown,
    features: [
      'Tout le contenu premium',
      'Analyses approfondies des experts',
      'Playlists cachées',
      'Archives underground'
    ],
    buttonText: 'Rejoindre',
    isPremium: true
  }
];

const DONATION_AMOUNTS = ['2€', '5€', '10€', 'Libre'];

export default function Support() {
  const [modalState, setModalState] = useState<{
    isOpen: boolean;
    type: 'subscription' | 'donation';
    tier?: string;
    amount?: string;
  }>({
    isOpen: false,
    type: 'subscription'
  });

  return (
    <div className="min-h-screen pt-24 pb-24 px-6">
      <div className="max-w-7xl mx-auto">
        <header className="mb-20 text-center">
          <GlitchText text="SOUTENIR L'ABÎME" as="h1" className="text-5xl md:text-8xl mb-6" />
          <p className="text-steel font-mono tracking-widest uppercase max-w-2xl mx-auto">
            "Ce que tu soutiens ici ne disparaît pas. Il évolue dans l’ombre."
          </p>
        </header>

        {/* Subscription Tiers */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-32">
          {TIERS.map((tier, i) => (
            <motion.div
              key={tier.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className={`relative p-8 md:p-10 metal-border flex flex-col h-full ${
                tier.highlight ? 'bg-zinc-900/80 border-blood/50 scale-105 z-10' : 'bg-zinc-950/50'
              }`}
            >
              {tier.highlight && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-blood text-white px-4 py-1 text-[10px] font-mono uppercase tracking-widest">
                  Recommandé
                </div>
              )}

              <div className="mb-8">
                <tier.icon className={`w-12 h-12 mb-6 ${tier.isPremium ? 'text-blood' : 'text-steel'}`} />
                <h3 className="text-3xl mb-2">{tier.name}</h3>
                <p className="text-4xl font-metal text-blood">{tier.price}</p>
              </div>

              <ul className="space-y-4 mb-12 flex-grow">
                {tier.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm text-dirty-white/70">
                    <Zap className="w-4 h-4 text-blood shrink-0 mt-0.5" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <button 
                onClick={() => tier.isPremium && setModalState({ isOpen: true, type: 'subscription', tier: tier.name })}
                disabled={!tier.isPremium}
                className={`w-full py-4 font-metal text-2xl transition-all ${
                  tier.isPremium 
                    ? 'bg-blood text-white hover:bg-red-700' 
                    : 'border border-steel/30 text-steel cursor-default'
                }`}
              >
                {tier.buttonText}
              </button>
            </motion.div>
          ))}
        </div>

        {/* Donation Section */}
        <section className="relative p-12 md:p-20 metal-border bg-zinc-900/30 overflow-hidden">
          <div className="relative z-10 max-w-3xl">
            <h2 className="text-4xl md:text-6xl mb-6">Soutenir la Scène</h2>
            <p className="text-xl text-dirty-white/70 mb-10 leading-relaxed">
              Soutiens l’underground. Garde le metal vivant. Vos dons permettent de maintenir cette plateforme indépendante et de mettre en avant les groupes les plus obscurs.
            </p>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
              {DONATION_AMOUNTS.map((amount) => (
                <button
                  key={amount}
                  onClick={() => setModalState({ isOpen: true, type: 'donation', amount })}
                  className="py-4 border border-steel/30 hover:border-blood hover:bg-blood/10 transition-all font-mono text-xl"
                >
                  {amount}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap gap-6 items-center">
              <div className="flex items-center gap-2 text-steel font-mono text-xs uppercase tracking-widest">
                <Heart className="w-4 h-4 text-blood" />
                Récompenses symboliques :
              </div>
              <div className="px-3 py-1 bg-zinc-800 border border-steel/20 text-[10px] font-mono uppercase">Badge Supporter</div>
              <div className="px-3 py-1 bg-zinc-800 border border-steel/20 text-[10px] font-mono uppercase">Groupe Caché</div>
              <div className="px-3 py-1 bg-zinc-800 border border-steel/20 text-[10px] font-mono uppercase">Remerciements Animés</div>
            </div>
          </div>

          {/* Background Decorative Element */}
          <div className="absolute top-1/2 right-0 -translate-y-1/2 opacity-5 hidden lg:block">
            <Skull className="w-96 h-96 text-blood" />
          </div>
        </section>

        {/* Footer CTA */}
        <div className="mt-32 text-center">
          <p className="text-steel font-mono text-sm uppercase tracking-[0.3em] mb-8">L'abîme vous attend</p>
          <button 
            onClick={() => setModalState({ isOpen: true, type: 'donation', amount: 'Libre' })}
            className="group flex items-center gap-4 mx-auto text-blood hover:text-white transition-colors"
          >
            <span className="text-3xl font-metal">Faire un don libre</span>
            <ArrowRight className="w-8 h-8 group-hover:translate-x-2 transition-transform" />
          </button>
        </div>
      </div>

      <SupportModal 
        isOpen={modalState.isOpen}
        onClose={() => setModalState({ ...modalState, isOpen: false })}
        type={modalState.type}
        tier={modalState.tier}
        amount={modalState.amount}
      />
    </div>
  );
}
