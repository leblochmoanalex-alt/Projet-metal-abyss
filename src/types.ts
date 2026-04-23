export type Page = 'home' | 'stories' | 'inspirations' | 'suggestions' | 'discoveries' | 'guardians' | 'soul' | 'search' | 'support' | 'favorites';

export interface UserProfile {
  genres: Record<string, number>;
  moods: Record<string, number>;
  energy: number; // 0 to 100
}

export interface Band {
  id: string;
  name: string;
  genre: string;
  country: string;
  description: string;
  region: 'Scandinavia' | 'USA' | 'Eastern Europe' | 'South America' | 'Asia' | 'Other';
  mood: 'Brutal' | 'Atmospheric' | 'Technical' | 'Occult';
  spotifyUrl?: string;
}

export interface Story {
  id: string;
  title: string;
  year: string;
  content: string;
  image?: string;
}

export interface Podcast {
  id: string;
  title: string;
  category: 'History' | 'Analysis' | 'Interview';
  duration: string;
  description: string;
}

export interface Expert {
  id: string;
  name: string;
  role: 'Critic' | 'Historian' | 'Journalist';
  bio: string;
  specialty: string;
}
