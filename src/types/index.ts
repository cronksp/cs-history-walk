export type EraId = 'origin-16' | 'golden-csgo' | 'miracles-dynasty' | 'cs2-modern';

export interface PlayerRosterMember {
  nickname: string;
  realName: string;
  role: string;
  country: string;
  countryCode: string; // ISO 2-letter
  hltvRating?: number;
  highlightStats?: string;
  photoUrl?: string;
}

export interface ExhibitMoment {
  id: string;
  title: string;
  subtitle: string;
  playerOrTeam: string;
  era: EraId;
  year: number;
  date: string;
  tournament: string;
  map: string;
  quote: string;
  commentators: string;
  story: string;
  gameImpact: string;
  videoEmbedId?: string; // YouTube embed ID or video url
  graffitiTitle?: string;
  graffitiDescription?: string;
  starIndex: number;
  position3D: [number, number, number]; // [x, y, z] in Three.js coordinates
  colorAccent: string;
  rosterWinner: {
    teamName: string;
    score: string;
    players: PlayerRosterMember[];
  };
  rosterRunnerUp?: {
    teamName: string;
    score: string;
    players: PlayerRosterMember[];
  };
  stats: {
    label: string;
    value: string;
  }[];
  weaponModelType?: 'awp' | 'deagle' | 'trophy' | 'knife' | 'ak47';
}

export interface EraDefinition {
  id: EraId;
  name: string;
  years: string;
  tagline: string;
  description: string;
  themeColor: string;
  wingZStart: number;
  wingZEnd: number;
  featuredLegends: string[];
}
