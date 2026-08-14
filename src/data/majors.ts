import { MajorTournamentExhibit, MajorEra } from '../types';

export const MAJOR_ERAS: MajorEra[] = [
  {
    id: 'early-majors',
    name: 'The First CS:GO Majors',
    years: '2013 – 2015',
    description: 'The inception of Valve-sponsored Major Championships, beginning at DreamHack Winter 2013 with $250,000 prize pools.',
    wingZStart: 0,
    wingZEnd: -50
  },
  {
    id: 'golden-csgo',
    name: 'The Million Dollar Era & Brazilian Reign',
    years: '2016 – 2017',
    description: 'Valve expands prize pools to $1,000,000 at MLG Columbus 2016. Luminosity/SK Gaming win back-to-back Majors.',
    wingZStart: -50,
    wingZEnd: -100
  },
  {
    id: 'astralis-dynasty',
    name: 'The Boston Miracle & Astralis 4-Major Era',
    years: '2018 – 2019',
    description: 'Cloud9 wins North America’s first Major in Boston, followed by Astralis capturing three consecutive Majors.',
    wingZStart: -100,
    wingZEnd: -150
  },
  {
    id: 'modern-majors',
    name: 'Post-Pandemic & The Final CS:GO Major',
    years: '2021 – 2024',
    description: 'NAVI’s undefeated Stockholm 2021 run, FaZe Clan’s Antwerp title, Vitality’s final CS:GO Major in Paris, and NAVI’s inaugural CS2 Major in Copenhagen.',
    wingZStart: -150,
    wingZEnd: -200
  }
];

export const MAJOR_EXHIBITS: MajorTournamentExhibit[] = [
  {
    id: 'dh-winter-2013',
    majorNumber: 1,
    name: 'DreamHack Winter 2013',
    year: 2013,
    date: 'Nov 28 – Nov 30, 2013',
    location: 'Jönköping, Sweden',
    venue: 'Elmia Convention Center',
    organizer: 'DreamHack / Valve',
    prizePool: '$250,000 USD',
    era: 'early-majors',
    starIndex: 1,
    position3D: [0, 0, -15],
    championTeam: 'Fnatic',
    runnerUpTeam: 'Ninjas in Pyjamas',
    seriesScore: '2 - 1',
    maps: [
      { mapName: 'Dust II', winnerScore: 16, runnerUpScore: 14, pickType: 'Winner Pick' },
      { mapName: 'Inferno', winnerScore: 6, runnerUpScore: 16, pickType: 'Runner-up Pick' },
      { mapName: 'Train', winnerScore: 16, runnerUpScore: 2, pickType: 'Decider' }
    ],
    officialMvp: {
      nickname: 'JW',
      realName: 'Jesper Wecksell',
      country: 'Sweden',
      tournamentRating: 1.28,
      mvpKills: 138,
      mvpDeaths: 104
    },
    roster: [
      { nickname: 'JW', realName: 'Jesper Wecksell', country: 'Sweden', countryCode: 'SE', role: 'AWPer', rating: 1.28, kdDiff: '+34', adr: 88.4, kast: 74.5, headshotPct: 32.1, isMvp: true },
      { nickname: 'flusha', realName: 'Robin Rönnquist', country: 'Sweden', countryCode: 'SE', role: 'Rifler / Support', rating: 1.25, kdDiff: '+31', adr: 84.2, kast: 76.0, headshotPct: 44.3 },
      { nickname: 'schneider', realName: 'Andreas Lindberg', country: 'Sweden', countryCode: 'SE', role: 'Rifler / Entry', rating: 1.18, kdDiff: '+19', adr: 79.6, kast: 72.8, headshotPct: 48.2 },
      { nickname: 'pronax', realName: 'Markus Wallsten', country: 'Sweden', countryCode: 'SE', role: 'In-Game Leader', rating: 1.05, kdDiff: '+2', adr: 68.1, kast: 69.4, headshotPct: 41.5 },
      { nickname: 'Devilwalk', realName: 'Jonatan Lundberg', country: 'Sweden', countryCode: 'SE', role: 'Rifler / Anchor', rating: 0.94, kdDiff: '-12', adr: 62.4, kast: 66.8, headshotPct: 40.0 }
    ],
    historicalFact: 'The inaugural Valve Counter-Strike Major. Fnatic entered as massive underdogs against the dominant NiP and captured the first-ever Major championship trophy.',
    youtubeEmbedId: 'm40s7l9PZdg',
    youtubeUrl: 'https://www.youtube.com/watch?v=m40s7l9PZdg',
    trophyModelType: 'trophy'
  },
  {
    id: 'ems-katowice-2014',
    majorNumber: 2,
    name: 'EMS One Katowice 2014',
    year: 2014,
    date: 'Mar 13 – Mar 16, 2014',
    location: 'Katowice, Poland',
    venue: 'Spodek Arena',
    organizer: 'ESL / Valve',
    prizePool: '$250,000 USD',
    era: 'early-majors',
    starIndex: 2,
    position3D: [0, 0, -32],
    championTeam: 'Virtus.pro',
    runnerUpTeam: 'Ninjas in Pyjamas',
    seriesScore: '2 - 0',
    maps: [
      { mapName: 'Mirage', winnerScore: 16, runnerUpScore: 9, pickType: 'Winner Pick' },
      { mapName: 'Inferno', winnerScore: 16, runnerUpScore: 10, pickType: 'Runner-up Pick' }
    ],
    officialMvp: {
      nickname: 'pashaBiceps',
      realName: 'Jarosław Jarząbkowski',
      country: 'Poland',
      tournamentRating: 1.38,
      mvpKills: 132,
      mvpDeaths: 85
    },
    roster: [
      { nickname: 'pashaBiceps', realName: 'Jarosław Jarząbkowski', country: 'Poland', countryCode: 'PL', role: 'AWPer', rating: 1.38, kdDiff: '+47', adr: 89.2, kast: 78.4, headshotPct: 36.8, isMvp: true },
      { nickname: 'Snax', realName: 'Janusz Pogorzelski', country: 'Poland', countryCode: 'PL', role: 'Rifler / Support', rating: 1.34, kdDiff: '+42', adr: 86.5, kast: 77.2, headshotPct: 49.5 },
      { nickname: 'byali', realName: 'Paweł Bieliński', country: 'Poland', countryCode: 'PL', role: 'Rifler / Entry', rating: 1.26, kdDiff: '+30', adr: 81.3, kast: 75.1, headshotPct: 52.0 },
      { nickname: 'TaZ', realName: 'Wiktor Wojtas', country: 'Poland', countryCode: 'PL', role: 'In-Game Leader', rating: 1.10, kdDiff: '+8', adr: 72.4, kast: 71.0, headshotPct: 48.1 },
      { nickname: 'NEO', realName: 'Filip Kubski', country: 'Poland', countryCode: 'PL', role: 'Rifler / Anchor', rating: 1.08, kdDiff: '+6', adr: 70.8, kast: 70.5, headshotPct: 45.3 }
    ],
    historicalFact: 'Virtus.pro, the legendary Polish "Golden Five", powered through the Spodek arena in front of a home crowd to win Poland’s sole CS:GO Major title.',
    youtubeEmbedId: 'DqM2tF5r8zE',
    youtubeUrl: 'https://www.youtube.com/watch?v=DqM2tF5r8zE',
    trophyModelType: 'trophy'
  },
  {
    id: 'esl-cologne-2015',
    majorNumber: 6,
    name: 'ESL One Cologne 2015',
    year: 2015,
    date: 'Aug 20 – Aug 23, 2015',
    location: 'Cologne, Germany',
    venue: 'LANXESS Arena ("Cathedral of Counter-Strike")',
    organizer: 'ESL / Valve',
    prizePool: '$250,000 USD',
    era: 'early-majors',
    starIndex: 3,
    position3D: [0, 0, -48],
    championTeam: 'Fnatic',
    runnerUpTeam: 'Team EnVyUs',
    seriesScore: '2 - 0',
    maps: [
      { mapName: 'Dust II', winnerScore: 19, runnerUpScore: 15, pickType: 'Runner-up Pick' },
      { mapName: 'Cobblestone', winnerScore: 16, runnerUpScore: 7, pickType: 'Winner Pick' }
    ],
    officialMvp: {
      nickname: 'flusha',
      realName: 'Robin Rönnquist',
      country: 'Sweden',
      tournamentRating: 1.38,
      mvpKills: 146,
      mvpDeaths: 98
    },
    roster: [
      { nickname: 'flusha', realName: 'Robin Rönnquist', country: 'Sweden', countryCode: 'SE', role: 'Rifler / Support', rating: 1.38, kdDiff: '+48', adr: 88.6, kast: 78.9, headshotPct: 46.2, isMvp: true },
      { nickname: 'olofmeister', realName: 'Olof Kajbjer', country: 'Sweden', countryCode: 'SE', role: 'Rifler / Entry', rating: 1.31, kdDiff: '+39', adr: 85.1, kast: 76.4, headshotPct: 47.5 },
      { nickname: 'KRIMZ', realName: 'Freddy Johansson', country: 'Sweden', countryCode: 'SE', role: 'Rifler / Anchor', rating: 1.24, kdDiff: '+28', adr: 79.8, kast: 77.0, headshotPct: 41.2 },
      { nickname: 'JW', realName: 'Jesper Wecksell', country: 'Sweden', countryCode: 'SE', role: 'AWPer', rating: 1.15, kdDiff: '+14', adr: 74.5, kast: 70.8, headshotPct: 30.5 },
      { nickname: 'pronax', realName: 'Markus Wallsten', country: 'Sweden', countryCode: 'SE', role: 'In-Game Leader', rating: 0.96, kdDiff: '-8', adr: 63.2, kast: 67.5, headshotPct: 38.0 }
    ],
    historicalFact: 'Fnatic became the first team in history to win three Major championships (and back-to-back Katowice + Cologne 2015 titles).',
    youtubeEmbedId: 'r53mK10nZ4k',
    youtubeUrl: 'https://www.youtube.com/watch?v=r53mK10nZ4k',
    trophyModelType: 'trophy'
  },
  {
    id: 'mlg-columbus-2016',
    majorNumber: 8,
    name: 'MLG Major Championship: Columbus 2016',
    year: 2016,
    date: 'Mar 29 – Apr 3, 2016',
    location: 'Columbus, Ohio, USA',
    venue: 'Nationwide Arena',
    organizer: 'MLG / Valve',
    prizePool: '$1,000,000 USD',
    era: 'golden-csgo',
    starIndex: 4,
    position3D: [0, 0, -70],
    championTeam: 'Luminosity Gaming',
    runnerUpTeam: 'Natus Vincere',
    seriesScore: '2 - 0',
    maps: [
      { mapName: 'Mirage', winnerScore: 19, runnerUpScore: 17, pickType: 'Runner-up Pick' },
      { mapName: 'Overpass', winnerScore: 16, runnerUpScore: 2, pickType: 'Winner Pick' }
    ],
    officialMvp: {
      nickname: 'coldzera',
      realName: 'Marcelo David',
      country: 'Brazil',
      tournamentRating: 1.36,
      mvpKills: 178,
      mvpDeaths: 114
    },
    roster: [
      { nickname: 'coldzera', realName: 'Marcelo David', country: 'Brazil', countryCode: 'BR', role: 'Rifler / Entry', rating: 1.36, kdDiff: '+64', adr: 89.4, kast: 79.2, headshotPct: 49.8, isMvp: true },
      { nickname: 'FalleN', realName: 'Gabriel Toledo', country: 'Brazil', countryCode: 'BR', role: 'In-Game Leader', rating: 1.25, kdDiff: '+44', adr: 79.6, kast: 76.5, headshotPct: 32.5 },
      { nickname: 'fer', realName: 'Fernando Alvarenga', country: 'Brazil', countryCode: 'BR', role: 'Rifler / Support', rating: 1.22, kdDiff: '+36', adr: 81.2, kast: 74.0, headshotPct: 47.1 },
      { nickname: 'fnx', realName: 'Lincoln Lau', country: 'Brazil', countryCode: 'BR', role: 'Rifler / Anchor', rating: 1.15, kdDiff: '+20', adr: 75.3, kast: 75.8, headshotPct: 44.0 },
      { nickname: 'TACO', realName: 'Epitácio de Melo', country: 'Brazil', countryCode: 'BR', role: 'Rifler / Entry', rating: 1.02, kdDiff: '+4', adr: 68.0, kast: 70.2, headshotPct: 46.2 }
    ],
    historicalFact: 'The first Major with a $1,000,000 prize pool. Luminosity Gaming became the first non-European team to win a Counter-Strike Major.',
    youtubeEmbedId: 'Kmqy28y366A',
    youtubeUrl: 'https://www.youtube.com/watch?v=Kmqy28y366A',
    trophyModelType: 'awp'
  },
  {
    id: 'eleague-boston-2018',
    majorNumber: 12,
    name: 'ELEAGUE Major: Boston 2018',
    year: 2018,
    date: 'Jan 19 – Jan 28, 2018',
    location: 'Boston, Massachusetts, USA',
    venue: 'Agganis Arena',
    organizer: 'ELEAGUE / Valve',
    prizePool: '$1,000,000 USD',
    era: 'astralis-dynasty',
    starIndex: 5,
    position3D: [0, 0, -110],
    championTeam: 'Cloud9',
    runnerUpTeam: 'FaZe Clan',
    seriesScore: '2 - 1',
    maps: [
      { mapName: 'Mirage', winnerScore: 14, runnerUpScore: 16, pickType: 'Runner-up Pick' },
      { mapName: 'Overpass', winnerScore: 16, runnerUpScore: 10, pickType: 'Winner Pick' },
      { mapName: 'Inferno', winnerScore: 22, runnerUpScore: 19, pickType: 'Decider' }
    ],
    officialMvp: {
      nickname: 'tarik',
      realName: 'Tarik Celik',
      country: 'United States',
      tournamentRating: 1.22,
      mvpKills: 172,
      mvpDeaths: 138
    },
    roster: [
      { nickname: 'tarik', realName: 'Tarik Celik', country: 'United States', countryCode: 'US', role: 'In-Game Leader', rating: 1.22, kdDiff: '+34', adr: 83.5, kast: 74.8, headshotPct: 48.5, isMvp: true },
      { nickname: 'Stewie2k', realName: 'Jacky Yip', country: 'United States', countryCode: 'US', role: 'Rifler / Entry', rating: 1.20, kdDiff: '+28', adr: 81.4, kast: 73.2, headshotPct: 45.0 },
      { nickname: 'autimatic', realName: 'Timothy Ta', country: 'United States', countryCode: 'US', role: 'Rifler / Support', rating: 1.21, kdDiff: '+30', adr: 80.8, kast: 75.6, headshotPct: 47.2 },
      { nickname: 'Skadoodle', realName: 'Tyler Latham', country: 'United States', countryCode: 'US', role: 'AWPer', rating: 1.15, kdDiff: '+24', adr: 72.1, kast: 76.0, headshotPct: 28.5 },
      { nickname: 'RUSH', realName: 'William Wierzba', country: 'United States', countryCode: 'US', role: 'Rifler / Anchor', rating: 1.05, kdDiff: '+6', adr: 69.4, kast: 71.5, headshotPct: 51.2 }
    ],
    historicalFact: 'North America’s first and only CS:GO Major title. Cloud9 came back from 11-15 on Map 3 against FaZe Clan in double overtime.',
    youtubeEmbedId: '7Q3Z86hR46k',
    youtubeUrl: 'https://www.youtube.com/watch?v=7Q3Z86hR46k',
    trophyModelType: 'awp'
  },
  {
    id: 'iem-katowice-2019',
    majorNumber: 14,
    name: 'IEM Katowice Major 2019',
    year: 2019,
    date: 'Feb 13 – Mar 3, 2019',
    location: 'Katowice, Poland',
    venue: 'Spodek Arena',
    organizer: 'ESL / Valve',
    prizePool: '$1,000,000 USD',
    era: 'astralis-dynasty',
    starIndex: 6,
    position3D: [0, 0, -135],
    championTeam: 'Astralis',
    runnerUpTeam: 'ENCE',
    seriesScore: '2 - 0',
    maps: [
      { mapName: 'Train', winnerScore: 16, runnerUpScore: 11, pickType: 'Runner-up Pick' },
      { mapName: 'Inferno', winnerScore: 16, runnerUpScore: 4, pickType: 'Winner Pick' }
    ],
    officialMvp: {
      nickname: 'Magisk',
      realName: 'Emil Reif',
      country: 'Denmark',
      tournamentRating: 1.28,
      mvpKills: 182,
      mvpDeaths: 122
    },
    roster: [
      { nickname: 'Magisk', realName: 'Emil Reif', country: 'Denmark', countryCode: 'DK', role: 'Rifler / Anchor', rating: 1.28, kdDiff: '+60', adr: 85.3, kast: 78.4, headshotPct: 51.5, isMvp: true },
      { nickname: 'dev1ce', realName: 'Nicolai Reedtz', country: 'Denmark', countryCode: 'DK', role: 'AWPer', rating: 1.26, kdDiff: '+54', adr: 80.9, kast: 77.2, headshotPct: 34.2 },
      { nickname: 'dupreeh', realName: 'Peter Rasmussen', country: 'Denmark', countryCode: 'DK', role: 'Rifler / Entry', rating: 1.18, kdDiff: '+32', adr: 78.5, kast: 74.0, headshotPct: 49.0 },
      { nickname: 'Xyp9x', realName: 'Andreas Højsleth', country: 'Denmark', countryCode: 'DK', role: 'Rifler / Support', rating: 1.15, kdDiff: '+26', adr: 72.8, kast: 79.5, headshotPct: 43.8 },
      { nickname: 'gla1ve', realName: 'Lukas Rossander', country: 'Denmark', countryCode: 'DK', role: 'In-Game Leader', rating: 1.08, kdDiff: '+12', adr: 71.0, kast: 72.4, headshotPct: 46.0 }
    ],
    historicalFact: 'Part of Astralis’ historic three-consecutive-Major streak (London 2018, Katowice 2019, Berlin 2019). Astralis only lost 1 map in the entire tournament.',
    youtubeEmbedId: 'r53mK10nZ4k',
    youtubeUrl: 'https://www.youtube.com/watch?v=r53mK10nZ4k',
    trophyModelType: 'trophy'
  },
  {
    id: 'pgl-stockholm-2021',
    majorNumber: 16,
    name: 'PGL Major Stockholm 2021',
    year: 2021,
    date: 'Oct 26 – Nov 7, 2021',
    location: 'Stockholm, Sweden',
    venue: 'Avicii Arena',
    organizer: 'PGL / Valve',
    prizePool: '$2,000,000 USD',
    era: 'modern-majors',
    starIndex: 7,
    position3D: [0, 0, -165],
    championTeam: 'Natus Vincere',
    runnerUpTeam: 'G2 Esports',
    seriesScore: '2 - 0',
    maps: [
      { mapName: 'Ancient', winnerScore: 16, runnerUpScore: 11, pickType: 'Runner-up Pick' },
      { mapName: 'Nuke', winnerScore: 22, runnerUpScore: 19, pickType: 'Winner Pick' }
    ],
    officialMvp: {
      nickname: 's1mple',
      realName: 'Aleksandr Kostyliev',
      country: 'Ukraine',
      tournamentRating: 1.47,
      mvpKills: 206,
      mvpDeaths: 122
    },
    roster: [
      { nickname: 's1mple', realName: 'Aleksandr Kostyliev', country: 'Ukraine', countryCode: 'UA', role: 'AWPer', rating: 1.47, kdDiff: '+84', adr: 93.8, kast: 78.8, headshotPct: 41.5, isMvp: true },
      { nickname: 'electronic', realName: 'Denis Sharipov', country: 'Russia', countryCode: 'RU', role: 'Rifler / Entry', rating: 1.28, kdDiff: '+48', adr: 84.6, kast: 76.5, headshotPct: 53.2 },
      { nickname: 'b1t', realName: 'Valeriy Vakhovskiy', country: 'Ukraine', countryCode: 'UA', role: 'Rifler / Support', rating: 1.21, kdDiff: '+36', adr: 78.4, kast: 75.2, headshotPct: 69.4 },
      { nickname: 'Perfecto', realName: 'Ilya Zalutskiy', country: 'Russia', countryCode: 'RU', role: 'Rifler / Anchor', rating: 1.09, kdDiff: '+18', adr: 68.2, kast: 81.2, headshotPct: 42.8 },
      { nickname: 'Boombl4', realName: 'Kirill Mikhailov', country: 'Russia', countryCode: 'RU', role: 'In-Game Leader', rating: 1.05, kdDiff: '+6', adr: 71.5, kast: 71.0, headshotPct: 48.0 }
    ],
    historicalFact: 'The only team in Counter-Strike history to win a Major without dropping a single map (10-0 map score throughout the event).',
    youtubeEmbedId: 'qjKjJ7z2r_8',
    youtubeUrl: 'https://www.youtube.com/watch?v=qjKjJ7z2r_8',
    trophyModelType: 'trophy'
  },
  {
    id: 'blast-paris-2023',
    majorNumber: 19,
    name: 'BLAST.tv Paris Major 2023',
    year: 2023,
    date: 'May 8 – May 21, 2023',
    location: 'Paris, France',
    venue: 'Accor Arena',
    organizer: 'BLAST / Valve',
    prizePool: '$1,250,000 USD',
    era: 'modern-majors',
    starIndex: 8,
    position3D: [0, 0, -188],
    championTeam: 'Team Vitality',
    runnerUpTeam: 'GamerLegion',
    seriesScore: '2 - 0',
    maps: [
      { mapName: 'Overpass', winnerScore: 16, runnerUpScore: 6, pickType: 'Runner-up Pick' },
      { mapName: 'Nuke', winnerScore: 16, runnerUpScore: 13, pickType: 'Winner Pick' }
    ],
    officialMvp: {
      nickname: 'ZywOo',
      realName: 'Mathieu Herbaut',
      country: 'France',
      tournamentRating: 1.39,
      mvpKills: 194,
      mvpDeaths: 118
    },
    roster: [
      { nickname: 'ZywOo', realName: 'Mathieu Herbaut', country: 'France', countryCode: 'FR', role: 'AWPer', rating: 1.39, kdDiff: '+76', adr: 89.5, kast: 79.4, headshotPct: 40.2, isMvp: true },
      { nickname: 'Spinx', realName: 'Lotan Giladi', country: 'Israel', countryCode: 'IL', role: 'Rifler / Entry', rating: 1.24, kdDiff: '+42', adr: 82.1, kast: 75.0, headshotPct: 56.4 },
      { nickname: 'Magisk', realName: 'Emil Reif', country: 'Denmark', countryCode: 'DK', role: 'Rifler / Anchor', rating: 1.18, kdDiff: '+28', adr: 77.4, kast: 76.2, headshotPct: 49.8 },
      { nickname: 'dupreeh', realName: 'Peter Rasmussen', country: 'Denmark', countryCode: 'DK', role: 'Rifler / Support', rating: 1.10, kdDiff: '+14', adr: 72.8, kast: 72.5, headshotPct: 48.0 },
      { nickname: 'apEX', realName: 'Dan Madesclaire', country: 'France', countryCode: 'FR', role: 'In-Game Leader', rating: 1.06, kdDiff: '+4', adr: 71.0, kast: 70.8, headshotPct: 44.5 }
    ],
    historicalFact: 'The 19th and final CS:GO Major in history before the transition to Counter-Strike 2. Peter "dupreeh" Rasmussen won his record 5th Major championship.',
    youtubeEmbedId: 'r53mK10nZ4k',
    youtubeUrl: 'https://www.youtube.com/watch?v=r53mK10nZ4k',
    trophyModelType: 'trophy'
  }
];
