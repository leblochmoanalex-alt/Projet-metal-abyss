import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Zap, Activity } from 'lucide-react';
import Swipe from './Swipe';
import ADN from './ADN';
import { Page } from '../types';

interface SoulProps {
  onPageChange: (page: Page) => void;
}

export default function Soul({ onPageChange }: SoulProps) {
  const [activeTab, setActiveTab] = useState<'swipe' | 'adn'>('swipe');

  return (
    <div className="min-h-screen pt-24 pb-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row gap-4 mb-12 border-b border-steel/20 pb-6">
          <button
            onClick={() => setActiveTab('swipe')}
            className={`flex items-center gap-3 px-6 py-3 font-metal text-2xl transition-all ${
              activeTab === 'swipe' ? 'text-blood border-b-2 border-blood' : 'text-steel hover:text-dirty-white'
            }`}
          >
            <Zap className="w-6 h-6" /> Découverte Abyssale
          </button>
          <button
            onClick={() => setActiveTab('adn')}
            className={`flex items-center gap-3 px-6 py-3 font-metal text-2xl transition-all ${
              activeTab === 'adn' ? 'text-blood border-b-2 border-blood' : 'text-steel hover:text-dirty-white'
            }`}
          >
            <Activity className="w-6 h-6" /> Mon ADN
          </button>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            {activeTab === 'swipe' ? (
              <Swipe />
            ) : (
              <ADN />
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
