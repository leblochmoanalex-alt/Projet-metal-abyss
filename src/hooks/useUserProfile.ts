import { useState, useEffect } from 'react';
import { UserProfile, Band } from '../types';

const INITIAL_PROFILE: UserProfile = {
  genres: {},
  moods: {},
  energy: 50,
};

export function useUserProfile() {
  const [profile, setProfile] = useState<UserProfile>(() => {
    const saved = localStorage.getItem('metal-abyss-profile');
    return saved ? JSON.parse(saved) : INITIAL_PROFILE;
  });

  useEffect(() => {
    localStorage.setItem('metal-abyss-profile', JSON.stringify(profile));
  }, [profile]);

  const updateUserProfile = (action: 'like' | 'skip', band: Band) => {
    setProfile(prev => {
      const newProfile = { ...prev };
      const weight = action === 'like' ? 10 : -5;

      // Update genres
      newProfile.genres[band.genre] = (newProfile.genres[band.genre] || 0) + weight;
      if (newProfile.genres[band.genre] < 0) newProfile.genres[band.genre] = 0;

      // Update moods
      newProfile.moods[band.mood] = (newProfile.moods[band.mood] || 0) + weight;
      if (newProfile.moods[band.mood] < 0) newProfile.moods[band.mood] = 0;

      // Update energy (simulation)
      if (action === 'like') {
        if (band.mood === 'Brutal') newProfile.energy = Math.min(100, newProfile.energy + 5);
        if (band.mood === 'Atmospheric') newProfile.energy = Math.max(0, newProfile.energy - 5);
      }

      return newProfile;
    });
  };

  const getTopGenres = (limit = 3) => {
    return Object.entries(profile.genres)
      .sort(([, a], [, b]) => (b as number) - (a as number))
      .slice(0, limit)
      .map(([genre]) => genre);
  };

  return { profile, updateUserProfile, getTopGenres };
}
