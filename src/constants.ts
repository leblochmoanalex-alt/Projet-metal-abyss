import { Band, Story, Podcast, Expert } from './types';

export const BANDS: Band[] = [
  // Scandinavia
  { 
    id: '1', 
    name: 'LIK', 
    genre: 'Death Metal', 
    country: 'Suède', 
    region: 'Scandinavia', 
    mood: 'Brutal', 
    description: 'Old school Swedish death metal dans la lignée de Dismember et Entombed',
    spotifyUrl: 'https://open.spotify.com/track/4EIQKBSIHTLgPYpTFnApu3'
  },
  { 
    id: '2', 
    name: 'Blood Red Throne', 
    genre: 'Death Metal', 
    country: 'Norvège', 
    region: 'Scandinavia', 
    mood: 'Brutal', 
    description: 'Death metal agressif et groovy porté par la scène norvégienne',
    spotifyUrl: 'https://open.spotify.com/track/53BRKEaOuTC0tS2wLHgsUH'
  },
  { 
    id: '3', 
    name: 'Baest', 
    genre: 'Death Metal', 
    country: 'Danemark', 
    region: 'Scandinavia', 
    mood: 'Brutal', 
    description: 'Groupe danois puissant avec riffs écrasants et énergie brute',
    spotifyUrl: 'https://open.spotify.com/track/0SoQh8gZGy8tQBiVrrZoJw'
  },
  { 
    id: '4', 
    name: 'Vredehammer', 
    genre: 'Blackened Death Metal', 
    country: 'Norvège', 
    region: 'Scandinavia', 
    mood: 'Technical', 
    description: 'Fusion entre black metal et death metal avec une grande technicité',
    spotifyUrl: 'https://open.spotify.com/track/71AoZRgS9pXyaqh1AalM53'
  },
  { 
    id: '5', 
    name: 'Ravaged By The Yeti', 
    genre: 'Death Metal', 
    country: 'Norvège', 
    region: 'Scandinavia', 
    mood: 'Brutal', 
    description: 'Death metal underground au son brut et primal',
    spotifyUrl: 'https://open.spotify.com/track/71oYIugL8E6BLjtLaZX3JS'
  },
  { 
    id: '6', 
    name: 'Entombed', 
    genre: 'Death \'n\' Roll', 
    country: 'Suède', 
    region: 'Scandinavia', 
    mood: 'Brutal', 
    description: 'Pionniers du death metal suédois avec un son culte',
    spotifyUrl: 'https://open.spotify.com/track/5faD0zZ9fMa3J5ZN3lIWtp'
  },
  { 
    id: '7', 
    name: 'Dismember', 
    genre: 'Death Metal', 
    country: 'Suède', 
    region: 'Scandinavia', 
    mood: 'Brutal', 
    description: 'Légende du death metal suédois avec son “buzzsaw tone”',
    spotifyUrl: 'https://open.spotify.com/track/52EJuzU66QlmlpMD88dWEm'
  },
  { 
    id: '8', 
    name: 'At The Gates', 
    genre: 'Melodic Death Metal', 
    country: 'Suède', 
    region: 'Scandinavia', 
    mood: 'Technical', 
    description: 'Groupe fondateur du death metal mélodique de Göteborg',
    spotifyUrl: 'https://open.spotify.com/track/2Vy4z1ZUN7RvN7syWI2yef'
  },
  { 
    id: '9', 
    name: 'Opeth', 
    genre: 'Progressive Death Metal', 
    country: 'Suède', 
    region: 'Scandinavia', 
    mood: 'Atmospheric', 
    description: 'Fusion entre death metal et rock progressif avec grande richesse musicale',
    spotifyUrl: 'https://open.spotify.com/track/2wXSx9UxsNIYidGi5r0SZ4'
  },
  { 
    id: '10', 
    name: 'Darkthrone', 
    genre: 'Black Metal', 
    country: 'Norvège', 
    region: 'Scandinavia', 
    mood: 'Occult', 
    description: 'Groupe culte du black metal avec une esthétique radicale',
    spotifyUrl: 'https://open.spotify.com/track/2JIRtFAIUkd86PQD12Hm7r'
  },

  // USA
  { 
    id: '11', 
    name: '200 Stab Wounds', 
    genre: 'Death Metal', 
    country: 'USA', 
    region: 'USA', 
    mood: 'Brutal', 
    description: 'Death metal moderne basé sur des grooves lourds et une esthétique gore',
    spotifyUrl: 'https://open.spotify.com/track/2COGKQeHi7BDFjoKXnpkMl'
  },
  { 
    id: '12', 
    name: 'Frozen Soul', 
    genre: 'Death Metal', 
    country: 'USA', 
    region: 'USA', 
    mood: 'Brutal', 
    description: 'Death metal glacé inspiré par Bolt Thrower',
    spotifyUrl: 'https://open.spotify.com/track/3W33bS0m3MGZdx5gvUKRDw'
  },
  { 
    id: '13', 
    name: 'Undeath', 
    genre: 'Death Metal', 
    country: 'USA', 
    region: 'USA', 
    mood: 'Brutal', 
    description: 'Revival death metal old school avec riffs accrocheurs',
    spotifyUrl: 'https://open.spotify.com/track/56L2qegbpORdtBsNnNcALd'
  },
  { 
    id: '14', 
    name: 'Sanguisugabogg', 
    genre: 'Death Metal', 
    country: 'USA', 
    region: 'USA', 
    mood: 'Brutal', 
    description: 'Death metal “caveman” lourd, sale et viscéral',
    spotifyUrl: 'https://open.spotify.com/track/0L73XCSIpp7oxOQ4GxBOLY'
  },
  { 
    id: '15', 
    name: 'Creeping Death', 
    genre: 'Death Metal', 
    country: 'USA', 
    region: 'USA', 
    mood: 'Brutal', 
    description: 'Death metal texan mêlant thrash et hardcore',
    spotifyUrl: 'https://open.spotify.com/track/3GeJhc6lM7I5afCGTmREpb'
  },
  { 
    id: '16', 
    name: 'Cannibal Corpse', 
    genre: 'Death Metal', 
    country: 'USA', 
    region: 'USA', 
    mood: 'Occult', 
    description: 'Grouique iconique et référence mondiale du death metal',
    spotifyUrl: 'https://open.spotify.com/track/4pFC6tuWErxbO61oFFq3BQ'
  },
  { 
    id: '17', 
    name: 'Morbid Angel', 
    genre: 'Death Metal', 
    country: 'USA', 
    region: 'USA', 
    mood: 'Technical', 
    description: 'Pionniers du death metal technique et occulte',
    spotifyUrl: 'https://open.spotify.com/track/5hmek3mrSYvfSElBsPNbxo'
  },
  { 
    id: '18', 
    name: 'Death', 
    genre: 'Technical Death Metal', 
    country: 'USA', 
    region: 'USA', 
    mood: 'Technical', 
    description: 'Groupe fondateur du death metal moderne',
    spotifyUrl: 'https://open.spotify.com/track/69Yia3qCLw6N9U80WhLwLn'
  },
  { 
    id: '19', 
    name: 'Immolation', 
    genre: 'Death Metal', 
    country: 'USA', 
    region: 'USA', 
    mood: 'Occult', 
    description: 'Death metal sombre et dissonant',
    spotifyUrl: 'https://open.spotify.com/track/5XgnmUfcgC0AsTtGcM2kRT'
  },
  { 
    id: '20', 
    name: 'Suffocation', 
    genre: 'Brutal Death Metal', 
    country: 'USA', 
    region: 'USA', 
    mood: 'Technical', 
    description: 'Pionniers du brutal death metal technique',
    spotifyUrl: 'https://open.spotify.com/track/7qvTHdpc9qu4TMPur5vs9w'
  },

  // Eastern Europe
  { 
    id: '21', 
    name: 'Hate', 
    genre: 'Blackened Death Metal', 
    country: 'Pologne', 
    region: 'Eastern Europe', 
    mood: 'Occult', 
    description: 'Blackened death metal rituel et sombre',
    spotifyUrl: 'https://open.spotify.com/track/0XleC4QUdIdgF0tRRPlz7y'
  },
  { 
    id: '22', 
    name: 'Batushka', 
    genre: 'Black Metal', 
    country: 'Pologne', 
    region: 'Eastern Europe', 
    mood: 'Occult', 
    description: 'Black metal atmosphérique inspiré des liturgies orthodoxes',
    spotifyUrl: 'https://open.spotify.com/track/34FWlbZHTtjslQ9u07ghTY'
  },
  { 
    id: '23', 
    name: 'Behemoth', 
    genre: 'Blackened Death Metal', 
    country: 'Pologne', 
    region: 'Eastern Europe', 
    mood: 'Atmospheric', 
    description: 'Groupe iconique fusionnant black et death metal',
    spotifyUrl: 'https://open.spotify.com/track/3jmkqJcTvtyuAk0YHTMkc7'
  },
  { 
    id: '24', 
    name: '1914', 
    genre: 'Blackened Death Metal', 
    country: 'Ukraine', 
    region: 'Eastern Europe', 
    mood: 'Brutal', 
    description: 'Blackened death/doom inspiré de la Première Guerre mondiale',
    spotifyUrl: 'https://open.spotify.com/track/3yYfPXQ5hRYVV7lgOFlPWr'
  },
  { 
    id: '25', 
    name: 'Hostia', 
    genre: 'Grindcore / Death Metal', 
    country: 'Pologne', 
    region: 'Eastern Europe', 
    mood: 'Brutal', 
    description: 'Fusion grindcore et death metal ultra agressif',
    spotifyUrl: 'https://open.spotify.com/track/2fdvpXVKLcDkvR8VpTHBjG'
  },
  { 
    id: '26', 
    name: 'Vader', 
    genre: 'Death Metal', 
    country: 'Pologne', 
    region: 'Eastern Europe', 
    mood: 'Technical', 
    description: 'Légende du death metal polonais avec influences thrash',
    spotifyUrl: 'https://open.spotify.com/track/4nwkxiAVNFMlF360A80vqQ'
  },
  { 
    id: '27', 
    name: 'Decapitated', 
    genre: 'Technical Death Metal', 
    country: 'Pologne', 
    region: 'Eastern Europe', 
    mood: 'Technical', 
    description: 'Référence mondiale du death metal technique moderne',
    spotifyUrl: 'https://open.spotify.com/track/4lNznSUjByH5zWpPZFFeff'
  },
  { 
    id: '28', 
    name: 'Mgła', 
    genre: 'Black Metal', 
    country: 'Pologne', 
    region: 'Eastern Europe', 
    mood: 'Occult', 
    description: 'Black metal nihiliste et atmosphérique',
    spotifyUrl: 'https://open.spotify.com/track/2Qt1jacZPSCRjGAXuoUgTt'
  },
  { 
    id: '29', 
    name: 'Drudkh', 
    genre: 'Atmospheric Black Metal', 
    country: 'Ukraine', 
    region: 'Eastern Europe', 
    mood: 'Atmospheric', 
    description: 'Black metal poétique inspiré de la nature et de l’histoire',
    spotifyUrl: 'https://open.spotify.com/track/4J49wC4YKFjwpCni2HVknh'
  },
  { 
    id: '30', 
    name: 'Katalepsy', 
    genre: 'Brutal Death Metal', 
    country: 'Russie', 
    region: 'Eastern Europe', 
    mood: 'Brutal', 
    description: 'Death metal russe massif et écrasant',
    spotifyUrl: 'https://open.spotify.com/track/0bEKzapk0wTfn4ua7kWImF'
  },

  // South America
  { 
    id: '31', 
    name: 'Claustrofobia', 
    genre: 'Death / Thrash Metal', 
    country: 'Brésil', 
    region: 'South America', 
    mood: 'Technical', 
    description: 'Metal brésilien énergique mêlant thrash et death',
    spotifyUrl: 'https://open.spotify.com/track/5E7WbdbTLdPL0Axg7h6AYa'
  },
  { 
    id: '32', 
    name: 'Krisiun', 
    genre: 'Death Metal', 
    country: 'Brésil', 
    region: 'South America', 
    mood: 'Brutal', 
    description: 'Trio brésilien ultra rapide et technique',
    spotifyUrl: 'https://open.spotify.com/track/7weCxvlfuw44C3ntdb3qGp'
  },
  { 
    id: '33', 
    name: 'NervoChaos', 
    genre: 'Death Metal', 
    country: 'Brésil', 
    region: 'South America', 
    mood: 'Brutal', 
    description: 'Death metal brut et agressif de l’underground brésilien',
    spotifyUrl: 'https://open.spotify.com/track/2qrjRo9ohn6mUCjIvjjxmI'
  },
  { 
    id: '34', 
    name: 'Mortem', 
    genre: 'Death Metal', 
    country: 'Pérou', 
    region: 'South America', 
    mood: 'Occult', 
    description: 'Death metal ancien à atmosphère sombre et occulte',
    spotifyUrl: 'https://open.spotify.com/track/2ESMrl2VvoTG86Jq86eIVq'
  },
  { 
    id: '35', 
    name: 'The Chasm', 
    genre: 'Death Metal', 
    country: 'Mexique', 
    region: 'South America', 
    mood: 'Atmospheric', 
    description: 'Death metal complexe et atmosphérique',
    spotifyUrl: 'https://open.spotify.com/track/7l6PT9r4Ed9VwgLWaLGKDj'
  },
  { 
    id: '36', 
    name: 'Sepultura', 
    genre: 'Thrash / Death Metal', 
    country: 'Brésil', 
    region: 'South America', 
    mood: 'Occult', 
    description: 'Groupe le plus influent du metal brésilien',
    spotifyUrl: 'https://open.spotify.com/track/2OoS1aZFAFscH1cUiKlazH'
  },
  { 
    id: '37', 
    name: 'Sarcófago', 
    genre: 'Black / Death Metal', 
    country: 'Brésil', 
    region: 'South America', 
    mood: 'Brutal', 
    description: 'Pionniers du metal extrême mondial',
    spotifyUrl: 'https://open.spotify.com/track/527SR1b4bqUhBpdcZjU9kQ'
  },
  { 
    id: '38', 
    name: 'Rebaelliun', 
    genre: 'Death Metal', 
    country: 'Brésil', 
    region: 'South America', 
    mood: 'Brutal', 
    description: 'Death metal rapide et destructeur',
    spotifyUrl: 'https://open.spotify.com/track/131r0bfORXI4zlBdce8NIY'
  },
  { 
    id: '39', 
    name: 'Pentagram Chile', 
    genre: 'Death / Thrash Metal', 
    country: 'Chili', 
    region: 'South America', 
    mood: 'Occult', 
    description: 'Groupe culte ayant influencé le death metal early',
    spotifyUrl: 'https://open.spotify.com/track/1AFQYjEEXmFGeedmz5LEg4'
  },
  { 
    id: '40', 
    name: 'Thy Antichrist', 
    genre: 'Black Metal', 
    country: 'Colombie', 
    region: 'South America', 
    mood: 'Atmospheric', 
    description: 'Black metal théâtral et atmosphérique',
    spotifyUrl: 'https://open.spotify.com/track/6qnB8OmHghuX5Zp1kyd5bF'
  },

  // Asia
  { 
    id: '41', 
    name: 'Rudra', 
    genre: 'Vedic Metal', 
    country: 'Inde', 
    region: 'Asia', 
    mood: 'Technical', 
    description: 'Fusion unique entre death metal et musique classique indienne',
    spotifyUrl: 'https://open.spotify.com/track/0dZVZbOi4sZQM2xNdag0oD'
  },
  { 
    id: '42', 
    name: 'Demonic Resurrection', 
    genre: 'Death Metal', 
    country: 'Inde', 
    region: 'Asia', 
    mood: 'Brutal', 
    description: 'Pionniers du metal extrême indien',
    spotifyUrl: 'https://open.spotify.com/track/3DnMt0hUFXLx1qajcghEsh'
  },
  { 
    id: '43', 
    name: 'Gutslit', 
    genre: 'Brutal Death Metal', 
    country: 'Inde', 
    region: 'Asia', 
    mood: 'Brutal', 
    description: 'Death metal extrême avec influences grindcore',
    spotifyUrl: 'https://open.spotify.com/track/3J5IKNupwWRlFoPMPDAgju'
  },
  { 
    id: '44', 
    name: 'Bloody Tyrant', 
    genre: 'Melodic Blackened Death Metal', 
    country: 'Taïwan', 
    region: 'Asia', 
    mood: 'Atmospheric', 
    description: 'Fusion de metal extrême et éléments folk asiatiques',
    spotifyUrl: 'https://open.spotify.com/track/7G9kHeeBykJ9sdhQVQJTUK'
  },
  { 
    id: '45', 
    name: 'Ripped To Shreds', 
    genre: 'Death Metal', 
    country: 'Taïwan / USA', 
    region: 'Asia', 
    mood: 'Brutal', 
    description: 'Death metal old school inspiré de l’histoire chinoise',
    spotifyUrl: 'https://open.spotify.com/track/7G9kHeeBykJ9sdhQVQJTUK'
  },
  { 
    id: '46', 
    name: 'Coffins', 
    genre: 'Death / Doom Metal', 
    country: 'Japon', 
    region: 'Asia', 
    mood: 'Technical', 
    description: 'Death doom lent, lourd et extrêmement sombre',
    spotifyUrl: 'https://open.spotify.com/track/4HXg7qnq4h2erJLHlY97WN'
  },
  { 
    id: '47', 
    name: 'Defiled', 
    genre: 'Death Metal', 
    country: 'Japon', 
    region: 'Asia', 
    mood: 'Technical', 
    description: 'Death metal japonais chaotique et technique',
    spotifyUrl: 'https://open.spotify.com/track/2heeJxBbUoSWQI9deO354m'
  },
  { 
    id: '48', 
    name: 'Chthonic', 
    genre: 'Melodic Death Metal', 
    country: 'Taïwan', 
    region: 'Asia', 
    mood: 'Atmospheric', 
    description: 'Groupe iconique mêlant metal et instruments traditionnels',
    spotifyUrl: 'https://open.spotify.com/track/5dnfPjgHJzSwlDNhvv6cIJ'
  },
  { 
    id: '49', 
    name: 'Wormrot', 
    genre: 'Grindcore', 
    country: 'Singapour', 
    region: 'Asia', 
    mood: 'Brutal', 
    description: 'Référence mondiale du grindcore moderne',
    spotifyUrl: 'https://open.spotify.com/track/1JHI0rwH8w5zPFO49R4yaM'
  },
  { 
    id: '50', 
    name: 'Impiety', 
    genre: 'Black / Death Metal', 
    country: 'Singapour', 
    region: 'Asia', 
    mood: 'Occult', 
    description: 'Blackened death metal agressif et primitif',
    spotifyUrl: 'https://open.spotify.com/track/4njsRNjmsEYUo0jtOjdcDk'
  },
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
