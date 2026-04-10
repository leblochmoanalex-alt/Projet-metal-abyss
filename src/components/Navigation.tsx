import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Home, BookOpen, Zap, Compass, Mic2, Users, Search, Heart, Star, Activity } from 'lucide-react';
import { Page } from '../types';

interface NavigationProps {
  currentPage: Page;
  onPageChange: (page: Page) => void;
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
}

const MENU_ITEMS: { id: Page; label: string; icon: any }[] = [
  { id: 'home', label: 'Accueil', icon: Home },
  { id: 'stories', label: 'Histoires', icon: BookOpen },
  { id: 'inspirations', label: 'Inspirations', icon: Zap },
  { id: 'suggestions', label: 'Suggestions', icon: Compass },
  { id: 'discoveries', label: 'Découvertes', icon: Search },
  { id: 'guardians', label: 'Les Gardiens', icon: Users },
  { id: 'soul', label: 'L\'Âme du Metal', icon: Activity },
  { id: 'search', label: 'Recherche', icon: Search },
  { id: 'favorites', label: 'Favoris', icon: Star },
  { id: 'support', label: 'Soutenir l\'Abîme', icon: Heart },
];

export default function Navigation({ currentPage, onPageChange, isOpen, setIsOpen }: NavigationProps) {
  return (
    <>
      <div className="fixed top-6 right-6 z-[100] flex items-center gap-3">
        <button
          onClick={() => onPageChange('support')}
          className={`p-3 bg-black/80 border transition-all group ${
            currentPage === 'support' ? 'border-blood text-blood' : 'border-steel/50 text-steel hover:border-blood hover:text-blood'
          }`}
          title="Soutenir l'Abîme"
        >
          <Heart className={`w-6 h-6 ${currentPage === 'support' ? 'fill-blood' : 'group-hover:fill-blood/20'}`} />
        </button>
        
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="p-3 bg-black/80 border border-steel/50 hover:border-blood transition-all group"
        >
          {isOpen ? <X className="w-6 h-6 text-blood" /> : <Menu className="w-6 h-6 group-hover:text-blood" />}
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-[90] bg-black/95 backdrop-blur-md flex flex-col items-center justify-center p-8"
          >
            <div className="absolute inset-0 opacity-10 pointer-events-none overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/asfalt-dark.png')]"></div>
            </div>

            <nav className="relative z-10 flex flex-col gap-6 text-center">
              {MENU_ITEMS.map((item, index) => (
                <motion.button
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  onClick={() => {
                    onPageChange(item.id);
                    setIsOpen(false);
                  }}
                  className={`group flex items-center gap-4 text-3xl md:text-5xl font-metal transition-all ${
                    currentPage === item.id ? 'text-blood' : 'text-dirty-white hover:text-blood'
                  }`}
                >
                  <item.icon className={`w-6 h-6 md:w-8 md:h-8 ${currentPage === item.id ? 'text-blood' : 'text-steel group-hover:text-blood'}`} />
                  <span className="relative">
                    {item.label}
                    {currentPage === item.id && (
                      <motion.div
                        layoutId="active-nav"
                        className="absolute -bottom-2 left-0 w-full h-1 bg-blood"
                      />
                    )}
                  </span>
                </motion.button>
              ))}
            </nav>

            <div className="absolute bottom-12 left-0 w-full text-center text-steel font-mono text-xs tracking-[0.2em] uppercase opacity-50">
              Metal Abyss — Underground Culture
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
