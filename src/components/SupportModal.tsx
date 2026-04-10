import { motion, AnimatePresence } from 'motion/react';
import { X, Skull, Zap, CreditCard, CheckCircle2 } from 'lucide-react';
import { useState } from 'react';

interface SupportModalProps {
  isOpen: boolean;
  onClose: () => void;
  type: 'subscription' | 'donation';
  tier?: string;
  amount?: string;
}

export default function SupportModal({ isOpen, onClose, type, tier, amount }: SupportModalProps) {
  const [step, setStep] = useState<'form' | 'processing' | 'success'>('form');

  const handleAction = () => {
    setStep('processing');
    setTimeout(() => {
      setStep('success');
    }, 2000);
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[200] flex items-center justify-center p-6">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/95 backdrop-blur-md"
        />
        
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="relative z-[210] w-full max-w-md bg-zinc-950 metal-border p-8 md:p-10 overflow-hidden"
        >
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 text-steel hover:text-blood transition-colors"
          >
            <X className="w-6 h-6" />
          </button>

          {step === 'form' && (
            <div className="space-y-6">
              <div className="text-center mb-8">
                <Skull className="w-12 h-12 text-blood mx-auto mb-4" />
                <h2 className="text-3xl font-metal text-blood">
                  {type === 'subscription' ? 'Rejoindre l\'Abîme' : 'Soutenir la Scène'}
                </h2>
                <p className="text-steel font-mono text-xs uppercase tracking-widest mt-2">
                  {tier ? `Offre : ${tier}` : amount ? `Don : ${amount}` : 'Soutien Underground'}
                </p>
              </div>

              <div className="space-y-4">
                <div className="p-4 bg-zinc-900 border border-steel/30">
                  <label className="block text-[10px] text-steel uppercase font-mono mb-2">Nom sur la carte</label>
                  <input 
                    type="text" 
                    placeholder="NOM DE L'OMBRE"
                    className="w-full bg-transparent border-none text-dirty-white focus:ring-0 font-mono uppercase"
                  />
                </div>
                <div className="p-4 bg-zinc-900 border border-steel/30">
                  <label className="block text-[10px] text-steel uppercase font-mono mb-2">Numéro de carte</label>
                  <div className="flex items-center gap-3">
                    <CreditCard className="w-5 h-5 text-steel" />
                    <input 
                      type="text" 
                      placeholder="**** **** **** ****"
                      className="w-full bg-transparent border-none text-dirty-white focus:ring-0 font-mono"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 bg-zinc-900 border border-steel/30">
                    <label className="block text-[10px] text-steel uppercase font-mono mb-2">Expiration</label>
                    <input 
                      type="text" 
                      placeholder="MM/YY"
                      className="w-full bg-transparent border-none text-dirty-white focus:ring-0 font-mono"
                    />
                  </div>
                  <div className="p-4 bg-zinc-900 border border-steel/30">
                    <label className="block text-[10px] text-steel uppercase font-mono mb-2">CVC</label>
                    <input 
                      type="text" 
                      placeholder="***"
                      className="w-full bg-transparent border-none text-dirty-white focus:ring-0 font-mono"
                    />
                  </div>
                </div>
              </div>

              <button 
                onClick={handleAction}
                className="w-full py-4 bg-blood text-white font-metal text-2xl hover:bg-red-700 transition-all transform hover:scale-[1.02] active:scale-95"
              >
                Confirmer le Rituel
              </button>
              
              <p className="text-[10px] text-steel text-center font-mono uppercase opacity-50">
                Ceci est une simulation. Aucune transaction réelle ne sera effectuée.
              </p>
            </div>
          )}

          {step === 'processing' && (
            <div className="py-20 text-center">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                className="w-16 h-16 border-4 border-blood border-t-transparent rounded-full mx-auto mb-8"
              />
              <h3 className="text-2xl font-metal text-blood animate-pulse">Traitement du Chaos...</h3>
            </div>
          )}

          {step === 'success' && (
            <div className="py-12 text-center">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="w-20 h-20 bg-blood rounded-full flex items-center justify-center mx-auto mb-8"
              >
                <CheckCircle2 className="w-12 h-12 text-white" />
              </motion.div>
              <h3 className="text-4xl font-metal text-blood mb-4">Bienvenue dans les profondeurs.</h3>
              <p className="text-dirty-white/70 mb-10">
                Votre soutien a été gravé dans l'acier. L'underground vous remercie.
              </p>
              <button 
                onClick={onClose}
                className="w-full py-4 border border-blood text-blood font-metal text-2xl hover:bg-blood hover:text-white transition-all"
              >
                Retourner à l'Abîme
              </button>
            </div>
          )}

          {/* Background Glitch Effect */}
          <div className="absolute inset-0 pointer-events-none opacity-10">
            <Zap className="absolute top-10 right-10 w-32 h-32 text-blood blur-3xl animate-pulse" />
            <Zap className="absolute bottom-10 left-10 w-32 h-32 text-blood blur-3xl animate-pulse" />
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
