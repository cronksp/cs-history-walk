import { EraDefinition } from '../types';

export const ERAS: EraDefinition[] = [
  {
    id: 'origin-16',
    name: 'The Origin & LAN Pioneers',
    years: '1999 – 2011',
    tagline: 'From Half-Life Mod to Cyberathlete Professional League',
    description: 'The foundation of esports. Lan centers, CRT monitors, the dominance of SK Gaming, Fnatic, and the Golden Five.',
    themeColor: '#4cd137',
    wingZStart: 0,
    wingZEnd: -40,
    featuredLegends: ['HeatoN', 'SpawN', 'f0rest (1.6)', 'NEO', 'Potti']
  },
  {
    id: 'golden-csgo',
    name: 'The Dawn of CS:GO & 87-0',
    years: '2012 – 2015',
    tagline: 'The First Majors, NiP Immortality, & Boostgate',
    description: 'Counter-Strike: Global Offensive launches. Ninjas in Pyjamas sets the historic 87-0 LAN streak, followed by Fnatic’s ruthless dominance and Valve’s first Major tournaments.',
    themeColor: '#e58e26',
    wingZStart: -40,
    wingZEnd: -85,
    featuredLegends: ['GeT_RiGhT', 'f0rest', 'olofmeister', 'flusha', 'Happy', 'JW']
  },
  {
    id: 'miracles-dynasty',
    name: 'Era of Miracles & The Astralis Era',
    years: '2016 – 2019',
    tagline: 'Graffitis, Jumping AWPs, Boston 2018 & 4x Major Greatness',
    description: 'The pinnacle of competitive drama. Brazilian dominance with Coldzera & Fallen, s1mple’s iconic falling AWP, Cloud9’s North American miracle in Boston, and Astralis’ tactical revolution.',
    themeColor: '#00d2d3',
    wingZStart: -85,
    wingZEnd: -135,
    featuredLegends: ['coldzera', 's1mple', 'Stewie2k', 'dev1ce', 'gla1ve', 'FalleN', 'dupreeh']
  },
  {
    id: 'cs2-modern',
    name: 'The Modern Era & CS2',
    years: '2020 – Present',
    tagline: 'Stockholm, The French Fairy Tale, and Sub-Tick Evolution',
    description: 'NAVI’s undefeated Stockholm Major run, ZywOo and Vitality claiming the final CS:GO Major in Paris, and the dawn of Counter-Strike 2.',
    themeColor: '#f1c40f',
    wingZStart: -135,
    wingZEnd: -180,
    featuredLegends: ['ZywOo', 's1mple', 'b1t', 'apEX', 'm0NESY', 'donk']
  }
];
