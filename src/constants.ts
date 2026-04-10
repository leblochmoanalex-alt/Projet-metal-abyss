import { Band, Story, Podcast, Expert } from './types';

export const BANDS: Band[] = [
  // Scandinavia
  { id: '1', name: 'LIK', genre: 'Death Metal', country: 'Sweden', region: 'Scandinavia', mood: 'Brutal', description: 'Old school Swedish death metal in the vein of Dismember and Entombed.' },
  { id: '2', name: 'Blood Red Throne', genre: 'Death Metal', country: 'Norway', region: 'Scandinavia', mood: 'Brutal', description: 'Aggressive and groovy death metal from the Norwegian masters.' },
  { id: '3', name: 'Baest', genre: 'Death Metal', country: 'Denmark', region: 'Scandinavia', mood: 'Brutal', description: 'Danish powerhouse delivering crushing riffs and powerful vocals.' },
  { id: '4', name: 'Vredehammer', genre: 'Blackened Death Metal', country: 'Norway', region: 'Scandinavia', mood: 'Technical', description: 'A blend of black and death metal with high technicality.' },
  { id: '5', name: 'Ravaged By The Yeti', genre: 'Death Metal', country: 'Norway', region: 'Scandinavia', mood: 'Brutal', description: 'Underground Norwegian death metal with a raw, primal sound.' },
  { id: '6', name: 'Entombed', genre: 'Death \'n\' Roll', country: 'Sweden', region: 'Scandinavia', mood: 'Brutal', description: 'Pioneers of the Swedish death metal sound.' },
  { id: '7', name: 'Dismember', genre: 'Death Metal', country: 'Sweden', region: 'Scandinavia', mood: 'Brutal', description: 'Legendary Swedish death metal known for the "buzzsaw" guitar tone.' },
  { id: '8', name: 'At The Gates', genre: 'Melodic Death Metal', country: 'Sweden', region: 'Scandinavia', mood: 'Technical', description: 'Pioneers of the Gothenburg melodic death metal scene.' },
  { id: '9', name: 'Opeth', genre: 'Progressive Death Metal', country: 'Sweden', region: 'Scandinavia', mood: 'Atmospheric', description: 'Masterful blend of death metal and progressive rock.' },
  { id: '10', name: 'Darkthrone', genre: 'Black Metal', country: 'Norway', region: 'Scandinavia', mood: 'Occult', description: 'Iconic black metal band that transitioned from death metal.' },

  // USA
  { id: '11', name: '200 Stab Wounds', genre: 'Death Metal', country: 'USA', region: 'USA', mood: 'Brutal', description: 'Modern death metal with a focus on heavy grooves and gore.' },
  { id: '12', name: 'Frozen Soul', genre: 'Death Metal', country: 'USA', region: 'USA', mood: 'Brutal', description: 'Cold, crushing death metal inspired by Bolt Thrower.' },
  { id: '13', name: 'Undeath', genre: 'Death Metal', country: 'USA', region: 'USA', mood: 'Brutal', description: 'Old school death metal revival with a focus on catchy riffs.' },
  { id: '14', name: 'Sanguisugabogg', genre: 'Death Metal', country: 'USA', region: 'USA', mood: 'Brutal', description: 'Caveman death metal with a heavy, disgusting sound.' },
  { id: '15', name: 'Creeping Death', genre: 'Death Metal', country: 'USA', region: 'USA', mood: 'Brutal', description: 'Texas death metal blending thrash and hardcore elements.' },
  { id: '16', name: 'Cannibal Corpse', genre: 'Death Metal', country: 'USA', region: 'USA', mood: 'Brutal', description: 'The most successful and iconic death metal band in history.' },
  { id: '17', name: 'Morbid Angel', genre: 'Death Metal', country: 'USA', region: 'USA', mood: 'Occult', description: 'Pioneers of technical and occult death metal.' },
  { id: '18', name: 'Death', genre: 'Technical Death Metal', country: 'USA', region: 'USA', mood: 'Technical', description: 'The band that defined the genre, led by Chuck Schuldiner.' },
  { id: '19', name: 'Immolation', genre: 'Death Metal', country: 'USA', region: 'USA', mood: 'Occult', description: 'New York death metal masters of dissonance and dark atmosphere.' },
  { id: '20', name: 'Suffocation', genre: 'Brutal Death Metal', country: 'USA', region: 'USA', mood: 'Technical', description: 'Pioneers of the brutal and technical death metal sound.' },

  // Eastern Europe
  { id: '21', name: 'Hate', genre: 'Blackened Death Metal', country: 'Poland', region: 'Eastern Europe', mood: 'Occult', description: 'Polish masters of dark, ritualistic blackened death metal.' },
  { id: '22', name: 'Batushka', genre: 'Black Metal', country: 'Poland', region: 'Eastern Europe', mood: 'Occult', description: 'Atmospheric black metal with Orthodox liturgical themes.' },
  { id: '23', name: 'Behemoth', genre: 'Blackened Death Metal', country: 'Poland', region: 'Eastern Europe', mood: 'Occult', description: 'Global icons of extreme metal, blending black and death metal.' },
  { id: '24', name: '1914', genre: 'Blackened Death Metal', country: 'Ukraine', region: 'Eastern Europe', mood: 'Atmospheric', description: 'WWI themed blackened death/doom metal.' },
  { id: '25', name: 'Hostia', genre: 'Grindcore/Death Metal', country: 'Poland', region: 'Eastern Europe', mood: 'Brutal', description: 'Aggressive blend of grindcore and death metal.' },
  { id: '26', name: 'Vader', genre: 'Death Metal', country: 'Poland', region: 'Eastern Europe', mood: 'Brutal', description: 'Legendary Polish death metal with thrash influences.' },
  { id: '27', name: 'Decapitated', genre: 'Technical Death Metal', country: 'Poland', region: 'Eastern Europe', mood: 'Technical', description: 'Masters of technical precision and modern death metal.' },
  { id: '28', name: 'Mgła', genre: 'Black Metal', country: 'Poland', region: 'Eastern Europe', mood: 'Occult', description: 'Nihilistic black metal with exceptional songwriting.' },
  { id: '29', name: 'Drudkh', genre: 'Atmospheric Black Metal', country: 'Ukraine', region: 'Eastern Europe', mood: 'Atmospheric', description: 'Poetic and atmospheric black metal inspired by nature and history.' },
  { id: '30', name: 'Katalepsy', genre: 'Brutal Death Metal', country: 'Russia', region: 'Eastern Europe', mood: 'Brutal', description: 'Crushing brutal death metal from Russia.' },

  // South America
  { id: '31', name: 'Claustrofobia', genre: 'Death/Thrash Metal', country: 'Brazil', region: 'South America', mood: 'Brutal', description: 'High-energy Brazilian metal blending death and thrash.' },
  { id: '32', name: 'Krisiun', genre: 'Death Metal', country: 'Brazil', region: 'South America', mood: 'Technical', description: 'Unstoppable Brazilian trio known for their speed and precision.' },
  { id: '33', name: 'NervoChaos', genre: 'Death Metal', country: 'Brazil', region: 'South America', mood: 'Brutal', description: 'Raw and aggressive death metal from the Brazilian underground.' },
  { id: '34', name: 'Mortem', genre: 'Death Metal', country: 'Peru', region: 'South America', mood: 'Occult', description: 'Legendary Peruvian death metal with a dark, occult vibe.' },
  { id: '35', name: 'The Chasm', genre: 'Death Metal', country: 'Mexico', region: 'South America', mood: 'Atmospheric', description: 'Unique and complex death metal with a focus on atmosphere.' },
  { id: '36', name: 'Sepultura', genre: 'Thrash/Death Metal', country: 'Brazil', region: 'South America', mood: 'Brutal', description: 'The most influential Brazilian metal band, pioneers of thrash/death.' },
  { id: '37', name: 'Sarcófago', genre: 'Black/Death Metal', country: 'Brazil', region: 'South America', mood: 'Occult', description: 'Pioneers of extreme metal, influencing black and death metal worldwide.' },
  { id: '38', name: 'Rebaelliun', genre: 'Death Metal', country: 'Brazil', region: 'South America', mood: 'Brutal', description: 'Fast and aggressive death metal in the vein of Krisiun.' },
  { id: '39', name: 'Pentagram Chile', genre: 'Death/Thrash Metal', country: 'Chile', region: 'South America', mood: 'Brutal', description: 'Cult Chilean band that influenced the early death metal scene.' },
  { id: '40', name: 'Thy Antichrist', genre: 'Black Metal', country: 'Colombia', region: 'South America', mood: 'Occult', description: 'Atmospheric and theatrical black metal from Colombia.' },

  // Asia
  { id: '41', name: 'Rudra', genre: 'Vedic Metal', country: 'Singapore', region: 'Asia', mood: 'Technical', description: 'Unique blend of death metal and Indian classical music.' },
  { id: '42', name: 'Demonic Resurrection', genre: 'Death Metal', country: 'India', region: 'Asia', mood: 'Technical', description: 'Pioneers of the Indian extreme metal scene.' },
  { id: '43', name: 'Gutslit', genre: 'Brutal Death Metal', country: 'India', region: 'Asia', mood: 'Brutal', description: 'Intense brutal death metal with grindcore influences.' },
  { id: '44', name: 'Bloody Tyrant', genre: 'Melodic Blackened Death Metal', country: 'Taiwan', region: 'Asia', mood: 'Atmospheric', description: 'Taiwanese metal blending folk elements with extreme metal.' },
  { id: '45', name: 'Ripped to Shreds', genre: 'Death Metal', country: 'USA/Taiwan', region: 'Asia', mood: 'Brutal', description: 'Old school death metal with themes from Chinese history.' },
  { id: '46', name: 'Coffins', genre: 'Death/Doom Metal', country: 'Japan', region: 'Asia', mood: 'Brutal', description: 'Japanese masters of filthy, slow-motion death metal.' },
  { id: '47', name: 'Defiled', genre: 'Death Metal', country: 'Japan', region: 'Asia', mood: 'Technical', description: 'Technical and chaotic death metal from Japan.' },
  { id: '48', name: 'Chthonic', genre: 'Melodic Death Metal', country: 'Taiwan', region: 'Asia', mood: 'Atmospheric', description: 'Taiwanese icons blending metal with traditional instruments.' },
  { id: '49', name: 'Wormrot', genre: 'Grindcore', country: 'Singapore', region: 'Asia', mood: 'Brutal', description: 'World-class grindcore from Singapore.' },
  { id: '50', name: 'Impiety', genre: 'Black/Death Metal', country: 'Singapore', region: 'Asia', mood: 'Occult', description: 'Legendary Singaporean band playing aggressive black/death metal.' },
];

export const STORIES: Story[] = [
  { 
    id: 's1', 
    title: 'The Birth of Death', 
    year: '1983', 
    content: 'The emergence of Possessed and Death (Mantas) in the early 80s marked the transition from thrash to a more extreme sound.',
    image: 'https://res.cloudinary.com/dn4ouiabs/image/upload/v1775806252/WnSy2HNpQvnJQVBnvv5kZk_tmfas2.jpg'
  },
  { 
    id: 's2', 
    title: 'The Swedish Buzzsaw', 
    year: '1989', 
    content: 'Sunlight Studios and the HM-2 pedal defined the iconic sound of Swedish death metal with bands like Entombed and Dismember.',
    image: 'https://res.cloudinary.com/dn4ouiabs/image/upload/v1775806517/1fed6579737011ab0577430cae5942af_cbtwqp.jpg'
  },
  { 
    id: 's3', 
    title: 'The Florida Explosion', 
    year: '1990', 
    content: 'Morrisound Recording became the mecca for death metal, producing legendary albums for Morbid Angel, Deicide, and Obituary.',
    image: 'https://res.cloudinary.com/dn4ouiabs/image/upload/v1775806426/16e14f5fdff7a7610762a9971772cde7_wlcwoc.jpg'
  },
  { 
    id: 's4', 
    title: 'Technical Evolution', 
    year: '1991', 
    content: 'Albums like "Human" by Death and "Effigy of the Forgotten" by Suffocation pushed the boundaries of technicality and brutality.',
    image: 'https://res.cloudinary.com/dn4ouiabs/image/upload/v1775806527/634c49a0aed29fc9a026b57c7194c906_eyzbmg.jpg'
  },
  { 
    id: 's5', 
    title: 'Melodic Revolution', 
    year: '1995', 
    content: 'The Gothenburg scene (At the Gates, In Flames, Dark Tranquillity) introduced melody into the aggression, creating a global phenomenon.',
    image: 'https://res.cloudinary.com/dn4ouiabs/image/upload/v1775806611/2a5a4a770b946a1ac70cda5b2e3346ca_fsth8q.jpg'
  },
  { id: 's6', title: 'The Modern Revival', year: '2010', content: 'A new wave of old-school death metal (OSDM) emerged, with bands like Blood Incantation and Tomb Mold bringing back the raw, cosmic sound.' },
  { 
    id: 's7', 
    title: 'The Digital Abyss', 
    year: '2024', 
    content: 'The underground goes global. Platforms like Bandcamp and specialized apps allow the most obscure bands to reach a worldwide audience instantly.',
    image: 'https://res.cloudinary.com/dn4ouiabs/image/upload/v1775806616/8569a7c77d5bcade2322da5e6d41b4f1_iwgino.jpg'
  },
];

export const PODCASTS: Podcast[] = [
  { id: 'p1', title: 'The History of the HM-2', category: 'History', duration: '45 min', description: 'An in-depth look at the pedal that defined Swedish death metal.' },
  { id: 'p2', title: 'Analyzing Dissonance', category: 'Analysis', duration: '30 min', description: 'How bands like Immolation and Gorguts use dissonance to create atmosphere.' },
  { id: 'p3', title: 'Interview with the Underground', category: 'Interview', duration: '60 min', description: 'Conversations with rising stars in the modern death metal scene.' },
  { id: 'p4', title: 'The Art of the Logo', category: 'Analysis', duration: '40 min', description: 'Why metal logos are often unreadable and what they communicate about the music.' },
  { id: 'p5', title: 'Extreme Metal & Philosophy', category: 'History', duration: '55 min', description: 'Exploring the lyrical themes of nihilism, occultism, and cosmic horror.' },
];

export const EXPERTS: Expert[] = [
  { id: 'e1', name: 'Albert Mudrian', role: 'Journalist', bio: 'Editor-in-chief of Decibel Magazine and author of "Choosing Death".', specialty: 'History of Death Metal' },
  { id: 'e2', name: 'Daniel Ekeroth', role: 'Historian', bio: 'Author of "Swedish Death Metal" and bassist for Iron Lamb.', specialty: 'Swedish Scene' },
  { id: 'e3', name: 'Dom Lawson', role: 'Critic', bio: 'Renowned metal critic for Metal Hammer and The Guardian.', specialty: 'Modern Extreme Metal' },
  { id: 'e4', name: 'Dayal Patterson', role: 'Historian', bio: 'Author of "Black Metal: Evolution of the Cult" and founder of Cult Never Dies.', specialty: 'Black Metal History' },
  { id: 'e5', name: 'Natalie J. Purcell', role: 'Journalist', bio: 'Sociologist and author of "Death Metal Music: The Passion and Politics of a Subculture".', specialty: 'Sociology of Metal' },
];
