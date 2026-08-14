export type EraId = 'early-majors' | 'golden-csgo' | 'astralis-dynasty' | 'modern-majors';

export interface PlayerMajorStats {
  nickname: string;
  realName: string;
  country: string;
  countryCode: string;
  role: 'In-Game Leader' | 'AWPer' | 'Rifler / Entry' | 'Rifler / Support' | 'Rifler / Anchor' | 'Coach';
  rating: number;      // HLTV Tournament Rating 1.0 or 2.0
  kdDiff: string;      // e.g. "+42" or "-8"
  adr: number;         // Average Damage per Round
  kast: number;        // KAST percentage (e.g. 74.2%)
  headshotPct: number; // Headshot percentage (e.g. 52.4%)
  isMvp?: boolean;
}

export interface MapScore {
  mapName: string;
  winnerScore: number;
  runnerUpScore: number;
  pickType?: 'Winner Pick' | 'Runner-up Pick' | 'Decider';
}

export interface MajorTournamentExhibit {
  id: string;
  majorNumber: number;
  name: string;
  year: number;
  date: string;
  location: string;
  venue: string;
  organizer: string;
  prizePool: string;
  era: EraId;
  starIndex: number;
  position3D: [number, number, number]; // [x, y, z]

  // Factual Match Details
  championTeam: string;
  runnerUpTeam: string;
  seriesScore: string; // e.g. "2 - 1" or "2 - 0"
  maps: MapScore[];

  // Official MVP
  officialMvp: {
    nickname: string;
    realName: string;
    country: string;
    tournamentRating: number;
    mvpKills: number;
    mvpDeaths: number;
  };

  // 5-man Champion Roster Factual Stats
  roster: PlayerMajorStats[];

  // Factual Tournament Highlights & Key Summary
  historicalFact: string;
  youtubeEmbedId: string;
  youtubeUrl: string;
  trophyModelType?: 'trophy' | 'awp' | 'deagle' | 'knife' | 'ak47';
}

export interface MajorEra {
  id: EraId;
  name: string;
  years: string;
  description: string;
  wingZStart: number;
  wingZEnd: number;
}
