import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mic2, Users } from 'lucide-react';
import Podcasts from './Podcasts';
import Experts from './Experts';
import { Page } from '../types';

interface GuardiansProps {
  onPageChange: (page: Page) => void;
}

export default function Guardians({ onPageChange }: GuardiansProps) {
  const [activeTab, setActiveTab] = useState<'podcasts' | 'experts'>('podcasts');

  return (
    <div className="min-h-screen pt-24 pb-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row gap-4 mb-12 border-b border-steel/20 pb-6">
          <button
            onClick={() => setActiveTab('podcasts')}
            className={`flex items-center gap-3 px-6 py-3 font-metal text-2xl transition-all ${
              activeTab === 'podcasts' ? 'text-blood border-b-2 border-blood' : 'text-steel hover:text-dirty-white'
            }`}
          >
            <Mic2 className="w-6 h-6" /> Radio Underground
          </button>
          <button
            onClick={() => setActiveTab('experts')}
            className={`flex items-center gap-3 px-6 py-3 font-metal text-2xl transition-all ${
              activeTab === 'experts' ? 'text-blood border-b-2 border-blood' : 'text-steel hover:text-dirty-white'
            }`}
          >
            <Users className="w-6 h-6" /> Les Gardiens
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
            {activeTab === 'podcasts' ? (
              <Podcasts onPageChange={onPageChange} />
            ) : (
              <Experts onPageChange={onPageChange} />
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
