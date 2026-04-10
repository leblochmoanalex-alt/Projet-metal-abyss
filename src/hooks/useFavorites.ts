import { useState, useEffect } from 'react';
import { Band } from '../types';

export function useFavorites() {
  const [favorites, setFavorites] = useState<Band[]>(() => {
    const saved = localStorage.getItem('metal-abyss-favorites');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('metal-abyss-favorites', JSON.stringify(favorites));
  }, [favorites]);

  const addFavorite = (band: Band) => {
    if (!favorites.find(f => f.id === band.id)) {
      setFavorites(prev => [...prev, band]);
    }
  };

  const removeFavorite = (bandId: string) => {
    setFavorites(prev => prev.filter(f => f.id !== bandId));
  };

  const isFavorite = (bandId: string) => {
    return !!favorites.find(f => f.id === bandId);
  };

  return { favorites, addFavorite, removeFavorite, isFavorite };
}
