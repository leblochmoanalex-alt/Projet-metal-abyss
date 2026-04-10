import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart } from 'lucide-react';
import Navigation from './Navigation';
import { Page } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  currentPage: Page;
  onPageChange: (page: Page) => void;
}

export default function Layout({ children, currentPage, onPageChange }: LayoutProps) {
  const [isNavOpen, setIsNavOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col relative">
      <div className="grain-overlay" />
      <div className="smoke-overlay" />
      
      <Navigation 
        currentPage={currentPage} 
        onPageChange={onPageChange} 
        isOpen={isNavOpen} 
        setIsOpen={setIsNavOpen} 
      />

      <main className="flex-grow">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.02 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="w-full"
          >
            {children}
          </motion.div>
        </AnimatePresence>
      </main>

      <footer className="py-20 px-6 border-t border-steel/20 bg-black text-center">
        <div className="max-w-4xl mx-auto mb-16">
          <Heart className="w-8 h-8 text-blood mx-auto mb-6" />
          <h3 className="text-3xl mb-4">Soutenir la scène</h3>
          <p className="text-steel font-mono text-xs uppercase tracking-widest mb-8">
            "Soutiens l’underground. Garde le metal vivant."
          </p>
          <button 
            onClick={() => onPageChange('support')}
            className="px-8 py-3 border border-blood text-blood hover:bg-blood hover:text-white transition-all font-metal text-xl"
          >
            Faire un don
          </button>
        </div>
        
        <p className="font-metal text-2xl text-blood mb-4">"Le metal ne se consomme pas. Il se découvre… et parfois, il te dévore."</p>
        <p className="font-mono text-[10px] text-steel tracking-widest uppercase opacity-50">
          © 2026 Metal Abyss — All rights reserved to the underground
        </p>
      </footer>
    </div>
  );
}
