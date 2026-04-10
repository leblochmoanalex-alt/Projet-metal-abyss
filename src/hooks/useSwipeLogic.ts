import { useState, useMemo } from 'react';
import { BANDS } from '../constants';
import { Band } from '../types';
import { useUserProfile } from './useUserProfile';
import { useFavorites } from './useFavorites';

export function useSwipeLogic() {
  const { updateUserProfile, getTopGenres } = useUserProfile();
  const { addFavorite } = useFavorites();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [explorationMode, setExplorationMode] = useState(false);

  const topGenres = getTopGenres(2);

  const bands = useMemo(() => {
    let list = [...BANDS];
    
    if (!explorationMode && topGenres.length > 0) {
      // Prioritize top genres
      const preferred = list.filter(b => topGenres.includes(b.genre));
      const others = list.filter(b => !topGenres.includes(b.genre));
      list = [...preferred.sort(() => Math.random() - 0.5), ...others.sort(() => Math.random() - 0.5)];
    } else {
      list.sort(() => Math.random() - 0.5);
    }
    
    return list;
  }, [explorationMode, topGenres]);

  const currentBand = bands[currentIndex % bands.length];

  const handleSwipe = (direction: 'left' | 'right', band: Band) => {
    if (direction === 'right') {
      updateUserProfile('like', band);
    } else {
      updateUserProfile('skip', band);
    }
    setCurrentIndex(prev => prev + 1);
  };

  const handleFavorite = (band: Band) => {
    addFavorite(band);
  };

  const toggleExplorationMode = () => {
    setExplorationMode(prev => !prev);
  };

  return { 
    currentBand, 
    handleSwipe, 
    handleFavorite, 
    explorationMode, 
    toggleExplorationMode,
    nextBand: bands[(currentIndex + 1) % bands.length]
  };
}
