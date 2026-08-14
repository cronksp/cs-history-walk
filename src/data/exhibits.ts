import { ExhibitMoment } from '../types';

export const EXHIBITS: ExhibitMoment[] = [
  {
    id: 'spawn-heaton-16',
    title: 'The Golden Age of 1.6 & SK Gaming',
    subtitle: 'HeatoN, Potti, and SpawN’s Legendary Ninja Defuse Attempt',
    playerOrTeam: 'SK Gaming / SpawN & HeatoN',
    era: 'origin-16',
    year: 2003,
    date: 'July 2003',
    tournament: 'CPL Summer 2003 / CPL Winter',
    map: 'de_inferno & de_cbble',
    quote: '"He is ninja defusing in the smoke... SpawN is attempting the impossible!"',
    commentators: 'Biss / Quad (TSR Sports)',
    story: 'In the early 2000s, SK Gaming Sweden established the greatest dynasty in early competitive gaming history. Led by Emil "HeatoN" Christensen and Tommy "Potti" Ingemarsson, and later featuring Abdisamad "SpawN" Mohamed, they pioneered crosshair placement, spray control, and smoke defuses that defined tactical FPS forever.',
    gameImpact: 'Established Counter-Strike as the premier global esport and proved tactical teamwork could surpass individual aim.',
    videoEmbedId: 'Z9qR99G44lU', // CS 1.6 legendary frag clip
    graffitiTitle: 'The 1.6 Golden Crosshair',
    graffitiDescription: 'Commemorating the players who invented modern competitive shooting fundamentals.',
    starIndex: 1,
    position3D: [0, 0, -18],
    colorAccent: '#4cd137',
    rosterWinner: {
      teamName: 'SK Gaming Sweden',
      score: '13 - 3',
      players: [
        { nickname: 'HeatoN', realName: 'Emil Christensen', role: 'In-Game Leader / Entry', country: 'Sweden', countryCode: 'SE', highlightStats: 'Pioneer of spray control' },
        { nickname: 'Potti', realName: 'Tommy Ingemarsson', role: 'Clutch Master', country: 'Sweden', countryCode: 'SE', highlightStats: 'Tactical genius & SK Co-founder' },
        { nickname: 'SpawN', realName: 'Abdisamad Mohamed', role: 'Star Fragger', country: 'Sweden', countryCode: 'SE', highlightStats: 'Iconic ninja defuses & deagle flicks' },
        { nickname: 'elemeNt', realName: 'Ola Moum', role: 'Lurker', country: 'Norway', countryCode: 'NO', highlightStats: 'Revolutionary rotator' },
        { nickname: 'fisker', realName: 'Christer Eriksson', role: 'Support', country: 'Sweden', countryCode: 'SE', highlightStats: 'Rock-solid anchor' }
      ]
    },
    stats: [
      { label: 'LAN Tournaments Won', value: '47 Titles' },
      { label: 'Map Dominance', value: '88% Win Rate' },
      { label: 'Prize Era', value: '$100,000+ CPL Purses' }
    ],
    weaponModelType: 'ak47'
  },
  {
    id: 'nip-87-0',
    title: 'Ninjas in Pyjamas 87-0 LAN Streak',
    subtitle: 'The Greatest Unbeaten Run in Esports History',
    playerOrTeam: 'Ninjas in Pyjamas (NiP)',
    era: 'golden-csgo',
    year: 2012,
    date: 'August 2012 – April 2013',
    tournament: 'DreamHack Valencia to SLTV StarSeries V',
    map: 'de_nuke, de_inferno, de_train',
    quote: '"Eighty-seven consecutive maps on LAN without dropping a single game."',
    commentators: 'Anders Blume & Semmler',
    story: 'When Counter-Strike: Global Offensive was released in 2012, Ninjas in Pyjamas adapted faster and harder than anyone on earth. GeT_RiGhT and f0rest formed an unstoppable duo, going 87 consecutive LAN maps undefeated over an 8-month stretch before finally falling to Virtus.pro.',
    gameImpact: 'Set an unbreakable record in esports history and created the template for modern CS:GO executes and team synergy.',
    videoEmbedId: 'r53mK10nZ4k',
    graffitiTitle: '87-0 Immortalized',
    graffitiDescription: 'The golden badge of Ninjas in Pyjamas unbroken reign.',
    starIndex: 2,
    position3D: [0, 0, -48],
    colorAccent: '#e58e26',
    rosterWinner: {
      teamName: 'Ninjas in Pyjamas (NiP)',
      score: '87 - 0',
      players: [
        { nickname: 'GeT_RiGhT', realName: 'Christopher Alesund', role: 'Lurker / Star', country: 'Sweden', countryCode: 'SE', hltvRating: 1.42, highlightStats: '#1 Player in World 2013 & 2014' },
        { nickname: 'f0rest', realName: 'Patrik Lindberg', role: 'Star Rifler / Secondary AWP', country: 'Sweden', countryCode: 'SE', hltvRating: 1.38, highlightStats: '#2 Player in World 2013' },
        { nickname: 'Xizt', realName: 'Richard Landström', role: 'In-Game Leader', country: 'Sweden', countryCode: 'SE', hltvRating: 1.15, highlightStats: 'Tactical mastermind' },
        { nickname: 'friberg', realName: 'Adam Friberg', role: 'King of Banana / Entry', country: 'Sweden', countryCode: 'SE', hltvRating: 1.18, highlightStats: 'Inferno Banana King' },
        { nickname: 'Fifflaren', realName: 'Robin Johansson', role: 'AWPer / Support', country: 'Sweden', countryCode: 'SE', hltvRating: 0.98, highlightStats: 'Team backbone' }
      ]
    },
    stats: [
      { label: 'LAN Maps Won In A Row', value: '87 Maps' },
      { label: 'Consecutive LAN Trophies', value: '9 Trophies' },
      { label: 'Streak Duration', value: '258 Days' }
    ],
    weaponModelType: 'trophy'
  },
  {
    id: 'boostmeister-overpass',
    title: 'The Olofmeister Pixel Boost ("Boostgate")',
    subtitle: 'The Most Controversial Counter-Strike Play in Major History',
    playerOrTeam: 'Fnatic / olofmeister',
    era: 'golden-csgo',
    year: 2014,
    date: 'November 28, 2014',
    tournament: 'DreamHack Winter 2014 Major Quarterfinal',
    map: 'de_overpass',
    quote: '"Fnatic with the illegal boost! He can see the entire map! LDLC have no idea where the shots are coming from!"',
    commentators: 'Anders Blume & Semmler',
    story: 'Down 3-12 against LDLC on Overpass, Fnatic executed a secret three-man boost atop CT spawn truck that allowed Olof "olofmeister" Kajbjer to oversee B-site, water, and T spawn with a SCAR-20 and Scout. Fnatic came back to win 16-13, igniting a massive tournament controversy that led to a forfeit and Valve patching the geometry.',
    gameImpact: 'Prompted Valve to add an official map graffiti warning sign and revolutionized map geometry checks.',
    videoEmbedId: 'r53mK10nZ4k',
    graffitiTitle: 'Overpass Balcony Warning Sign',
    graffitiDescription: 'Official in-game sign reading "Geländer übersteigen verboten!" (Do not climb over railing).',
    starIndex: 3,
    position3D: [0, 0, -68],
    colorAccent: '#ff9f43',
    rosterWinner: {
      teamName: 'Fnatic',
      score: '16 - 13 (Forfeited)',
      players: [
        { nickname: 'olofmeister', realName: 'Olof Kajbjer', role: 'Star Rifler / Sniper', country: 'Sweden', countryCode: 'SE', hltvRating: 1.35, highlightStats: '#1 Player in World 2015' },
        { nickname: 'JW', realName: 'Jesper Wecksell', role: 'Aggressive AWPer', country: 'Sweden', countryCode: 'SE', hltvRating: 1.22, highlightStats: 'Major MVP' },
        { nickname: 'flusha', realName: 'Robin Rönnquist', role: 'Lurker / Game Sense Master', country: 'Sweden', countryCode: 'SE', hltvRating: 1.28, highlightStats: 'Senior Vac Master' },
        { nickname: 'KRIMZ', realName: 'Freddy Johansson', role: 'Support / Anchor', country: 'Sweden', countryCode: 'SE', hltvRating: 1.26, highlightStats: 'Best CT Anchor' },
        { nickname: 'pronax', realName: 'Markus Wallsten', role: 'In-Game Leader', country: 'Sweden', countryCode: 'SE', hltvRating: 0.94, highlightStats: '3x Major Winning IGL' }
      ]
    },
    stats: [
      { label: 'Deficit Overcome', value: '3 - 12 Comeback' },
      { label: 'Map Elevation', value: 'Overlook entire map' },
      { label: 'Resulting Major Titles', value: '3 Major Crowns' }
    ],
    weaponModelType: 'knife'
  },
  {
    id: 'happy-deagle-ace',
    title: 'Happy’s 0.1s Reaction Deagle Ace',
    subtitle: 'The Most Viewed Counter-Strike Clip of All Time',
    playerOrTeam: 'Team EnVyUs / Happy',
    era: 'golden-csgo',
    year: 2015,
    date: 'September 20, 2015',
    tournament: 'DreamHack Open London 2015 Grand Final',
    map: 'de_inferno',
    quote: '"HAPPY WITH ONE! HAPPY WITH TWO! AND ANOTHER ONE, OH AND A THIRD! HAPPY! ARE YOU KIDDING ME?!"',
    commentators: 'Semmler & Anders Blume',
    story: 'On Banana on Inferno against Team SoloMid (TSM), Vincent "Happy" Schopenhauer held the corner with a Desert Eagle through a thick wall of smoke. In less than 5 seconds, he landed four crisp headshots through smoke and flashes, finishing with an ace that broke the internet.',
    gameImpact: 'Accumulated over 25 million views worldwide and defined the high-risk, high-reward power of the Deagle.',
    videoEmbedId: 'r53mK10nZ4k',
    graffitiTitle: 'The Deagle Precision Icon',
    graffitiDescription: 'Commemorating the cleanest eco round deagle ace in tournament finals.',
    starIndex: 4,
    position3D: [0, 0, -80],
    colorAccent: '#1dd1a1',
    rosterWinner: {
      teamName: 'Team EnVyUs',
      score: '16 - 11',
      players: [
        { nickname: 'Happy', realName: 'Vincent Schopenhauer', role: 'Lurker / IGL', country: 'France', countryCode: 'FR', hltvRating: 1.34, highlightStats: '5 Deagle Kills (4 through smoke)' },
        { nickname: 'NBK-', realName: 'Nathan Schmitt', role: 'Support / Kingmaker', country: 'France', countryCode: 'FR', hltvRating: 1.12, highlightStats: 'French CS legend' },
        { nickname: 'kennyS', realName: 'Kenny Schrub', role: 'Star AWPer', country: 'France', countryCode: 'FR', hltvRating: 1.31, highlightStats: 'Peak AWP speed' },
        { nickname: 'apEX', realName: 'Dan Madesclaire', role: 'Entry Fragger', country: 'France', countryCode: 'FR', hltvRating: 1.16, highlightStats: 'Unmatched aggression' },
        { nickname: 'kioShiMa', realName: 'Fabien Fiey', role: 'Anchor', country: 'France', countryCode: 'FR', hltvRating: 1.09, highlightStats: 'The Problem solver' }
      ]
    },
    stats: [
      { label: 'Ace Duration', value: '4.8 Seconds' },
      { label: 'Headshot Accuracy', value: '100% (5/5 Headshots)' },
      { label: 'Global Video Views', value: '30M+ Views' }
    ],
    weaponModelType: 'deagle'
  },
  {
    id: 'coldzera-jumping-awp',
    title: 'Coldzera’s Jumping Double AWP Miracle',
    subtitle: 'The Iconic B-Apartments Miracle at MLG Columbus 2016',
    playerOrTeam: 'Luminosity Gaming / coldzera',
    era: 'miracles-dynasty',
    year: 2016,
    date: 'April 2, 2016',
    tournament: 'MLG Columbus 2016 Major Semifinal',
    map: 'de_mirage',
    quote: '"WHAT IS THIS?! A JUMPING DOUBLE FROM COLD! WHAT IS HAPPENING IN THE APARTMENTS?! COLDZERA UNBELIEVABLE!"',
    commentators: 'James Bardolph & Daniel "ddk" Kapadia',
    story: 'Facing match point at 9-15 against Team Liquid in the Major semifinal, Marcelo "coldzera" David held B-Apartments with an AWP. He got a jumping no-scope collateral that killed two players mid-air, then hit a third no-scope. Luminosity completed the overtime comeback, won the Major, and initiated Brazilian CS dominance.',
    gameImpact: 'Valve added a permanent in-game graffiti of a winged AWP with four red skulls to Mirage B-site apartments.',
    videoEmbedId: 'r53mK10nZ4k',
    graffitiTitle: 'The Winged AWP Graffiti (Mirage B Apartments)',
    graffitiDescription: 'A flying AWP with 4 skull halos commemorating the jumping collateral.',
    starIndex: 5,
    position3D: [0, 0, -96],
    colorAccent: '#00d2d3',
    rosterWinner: {
      teamName: 'Luminosity Gaming',
      score: '19 - 17 (OT)',
      players: [
        { nickname: 'coldzera', realName: 'Marcelo David', role: 'Star Rifler / Sniper', country: 'Brazil', countryCode: 'BR', hltvRating: 1.54, highlightStats: '#1 Player in World 2016 & 2017' },
        { nickname: 'FalleN', realName: 'Gabriel Toledo', role: 'In-Game Leader / AWPer', country: 'Brazil', countryCode: 'BR', hltvRating: 1.25, highlightStats: 'The Godfather of Brazilian CS' },
        { nickname: 'fer', realName: 'Fernando Alvarenga', role: 'Aggressive Lurker', country: 'Brazil', countryCode: 'BR', hltvRating: 1.28, highlightStats: 'Unstoppable push style' },
        { nickname: 'fnx', realName: 'Lincoln Lau', role: 'Clutch Specialist', country: 'Brazil', countryCode: 'BR', hltvRating: 1.14, highlightStats: '100% Major winrate at 2 Majors' },
        { nickname: 'TACO', realName: 'Epitácio de Melo', role: 'Entry / Bait', country: 'Brazil', countryCode: 'BR', hltvRating: 1.02, highlightStats: 'Unselfish space maker' }
      ]
    },
    stats: [
      { label: 'Score at Time of Play', value: '9 - 15 Match Point' },
      { label: 'Final Map Score', value: '19 - 17 (Win in OT)' },
      { label: 'Kills in Sequence', value: '4 Kills (1 Collateral)' }
    ],
    weaponModelType: 'awp'
  },
  {
    id: 's1mple-falling-noscope',
    title: 's1mple’s Falling No-Scope Heaven Drop',
    subtitle: 'The Definition of Absolute Audacity at ESL One Cologne 2016',
    playerOrTeam: 'Team Liquid / s1mple',
    era: 'miracles-dynasty',
    year: 2016,
    date: 'July 9, 2016',
    tournament: 'ESL One Cologne 2016 Major Semifinal',
    map: 'de_cache',
    quote: '"THIS IS NOT FPL, THIS IS A MAJOR! S1MPLE FALLS FROM HEAVEN AND NO-SCOPES TWO PLAYERS!"',
    commentators: 'James Bardolph & Daniel "ddk" Kapadia',
    story: 'Clutching a 1v2 on Cache B-site against Fnatic’s dennis and KRIMZ, 18-year-old Aleksandr "s1mple" Kostyliev jumped off heaven balcony and no-scoped dennis mid-air, then immediately no-scoped KRIMZ across the site without scoping in once.',
    gameImpact: 'Valve etched a falling winged angel graffiti onto Cache B-site wall; s1mple tattooed the graffiti onto his shoulder.',
    videoEmbedId: 'r53mK10nZ4k',
    graffitiTitle: 'The Falling Angel Graffiti (Cache B-Site)',
    graffitiDescription: 'A descending angel with crosshair wings and AWP rifle overlooking B Site.',
    starIndex: 6,
    position3D: [0, 0, -110],
    colorAccent: '#54a0ff',
    rosterWinner: {
      teamName: 'Team Liquid',
      score: '16 - 11',
      players: [
        { nickname: 's1mple', realName: 'Aleksandr Kostyliev', role: 'The GOAT / Star AWPer', country: 'Ukraine', countryCode: 'UA', hltvRating: 1.48, highlightStats: '3x #1 Player in World (2018, 2021, 2022)' },
        { nickname: 'EliGE', realName: 'Jonathan Jablonowski', role: 'Entry Rifler', country: 'United States', countryCode: 'US', hltvRating: 1.26, highlightStats: 'Top 5 player world 2019' },
        { nickname: 'nitr0', realName: 'Nicholas Cannella', role: 'In-Game Leader', country: 'United States', countryCode: 'US', hltvRating: 1.05, highlightStats: 'Captain America' },
        { nickname: 'Hiko', realName: 'Spencer Martin', role: 'Clutch Anchor', country: 'United States', countryCode: 'US', hltvRating: 1.10, highlightStats: 'Inhuman reactions' },
        { nickname: 'jdm64', realName: 'Josh Marzano', role: 'Primary Sniper', country: 'United States', countryCode: 'US', hltvRating: 1.08, highlightStats: 'Lounging AWPer' }
      ]
    },
    stats: [
      { label: 'Scope Time', value: '0.00 Seconds' },
      { label: 'Airborne Distance', value: '12 ft Drop' },
      { label: 'Legacy Tattoo', value: 'Tattooed on s1mple’s Arm' }
    ],
    weaponModelType: 'awp'
  },
  {
    id: 'cloud9-boston-major',
    title: 'Cloud9 Boston Major 2018 Miracle',
    subtitle: '"Stewie2k Holds Alone on B! But Look at the Time!"',
    playerOrTeam: 'Cloud9 / Stewie2k, Tarik, Skadoodle',
    era: 'miracles-dynasty',
    year: 2018,
    date: 'January 28, 2018',
    tournament: 'ELEAGUE Major: Boston 2018 Grand Final',
    map: 'de_inferno (Map 3 Decider)',
    quote: '"BUT LOOK AT THE TIME! There’s four seconds to plant the bomb! Stewie’s won the round! Boston is going crazy! Cloud9 have done it!"',
    commentators: 'James Bardolph & Daniel "ddk" Kapadia',
    story: 'Down 11-15 on Inferno against the European superteam FaZe Clan (NiKo, GuardiaN, olofmeister, rain, karrigan), North America’s Cloud9 staged a legendary comeback. In round 30, Jacky "Stewie2k" Yip held B-site with an AWP against a four-man execute, forcing overtime and giving North America its first and only CS:GO Major title.',
    gameImpact: 'Cemented the greatest finals crowd atmosphere in esports history and proved underdog resilience.',
    videoEmbedId: 'r53mK10nZ4k',
    graffitiTitle: 'The Boston Major Banner',
    graffitiDescription: 'Commemorating North America’s only Major championship crown.',
    starIndex: 7,
    position3D: [0, 0, -124],
    colorAccent: '#0984e3',
    rosterWinner: {
      teamName: 'Cloud9 (Boston Major Champions)',
      score: '22 - 19 (Double OT)',
      players: [
        { nickname: 'tarik', realName: 'Tarik Celik', role: 'Major MVP / Entry', country: 'United States', countryCode: 'US', hltvRating: 1.32, highlightStats: 'Boston Major MVP' },
        { nickname: 'Stewie2k', realName: 'Jacky Yip', role: 'Smoke Criminal / Secondary AWP', country: 'United States', countryCode: 'US', hltvRating: 1.25, highlightStats: 'B-Site savior in Round 30' },
        { nickname: 'Skadoodle', realName: 'Tyler Latham', role: 'Primary AWPer', country: 'United States', countryCode: 'US', hltvRating: 1.15, highlightStats: '"I\'m not crying, you\'re crying"' },
        { nickname: 'autimatic', realName: 'Timothy Ta', role: 'Lurker / Anchor', country: 'United States', countryCode: 'US', hltvRating: 1.24, highlightStats: 'Mr. Consistent' },
        { nickname: 'RUSH', realName: 'William Wierzba', role: 'Hard Entry / Support', country: 'United States', countryCode: 'US', hltvRating: 1.08, highlightStats: 'First contact initiator' }
      ]
    },
    stats: [
      { label: 'Deficit Overcome', value: '11 - 15 Comeback' },
      { label: 'Overtime Rounds', value: 'Double Overtime (22-19)' },
      { label: 'NA Major Titles', value: '1st in History' }
    ],
    weaponModelType: 'awp'
  },
  {
    id: 'astralis-era-dynasty',
    title: 'The Astralis Era & 4x Major Greatness',
    subtitle: 'The Complete Tactical Mastery and 3 Consecutive Major Crowns',
    playerOrTeam: 'Astralis (dev1ce, dupreeh, gla1ve, Xyp9x, Magisk)',
    era: 'miracles-dynasty',
    year: 2019,
    date: '2017 – 2019',
    tournament: 'Atlanta, London, Katowice, Berlin Majors',
    map: 'de_nuke (31-0 LAN streak), de_inferno',
    quote: '"Astralis have redefined how Counter-Strike is played at every fundamental level."',
    commentators: 'Machine & SPUNJ',
    story: 'Led by in-game leader Lukas "gla1ve" Rossander and coach zonic, Astralis built the most dominant tactical machine in CS history. With dev1ce’s clinical sniping, Xyp9x’s "Clutch Minister" composure, and dupreeh & Magisk’s firepower, Astralis won 4 Majors—including three consecutive titles (FaceIT London 2018, IEM Katowice 2019, StarLadder Berlin 2019).',
    gameImpact: 'Invented modern utility usage, line-ups, economy management, and established the gold standard for sports psychology.',
    videoEmbedId: 'r53mK10nZ4k',
    graffitiTitle: 'The 4-Star Red Star Monument',
    graffitiDescription: 'The 4 Major Stars inscribed in esports lore.',
    starIndex: 8,
    position3D: [0, 0, -136],
    colorAccent: '#e74c3c',
    rosterWinner: {
      teamName: 'Astralis (4x Major Dynasty)',
      score: '4x Major Champions',
      players: [
        { nickname: 'dev1ce', realName: 'Nicolai Reedtz', role: 'Clinical AWPer', country: 'Denmark', countryCode: 'DK', hltvRating: 1.36, highlightStats: '2x Major MVP / 19 MVPs total' },
        { nickname: 'dupreeh', realName: 'Peter Rasmussen', role: 'Entry Fragger', country: 'Denmark', countryCode: 'DK', hltvRating: 1.20, highlightStats: 'Only player with 5 Major trophies' },
        { nickname: 'gla1ve', realName: 'Lukas Rossander', role: 'In-Game Leader', country: 'Denmark', countryCode: 'DK', hltvRating: 1.12, highlightStats: 'Greatest tactical IGL ever' },
        { nickname: 'Magisk', realName: 'Emil Reif', role: 'Star Anchor', country: 'Denmark', countryCode: 'DK', hltvRating: 1.24, highlightStats: 'Katowice Major MVP' },
        { nickname: 'Xyp9x', realName: 'Andreas Højsleth', role: 'Clutch Minister', country: 'Denmark', countryCode: 'DK', hltvRating: 1.10, highlightStats: 'Highest 1vX clutch conversion in CS' }
      ]
    },
    stats: [
      { label: 'Major Championships', value: '4 Major Titles (3 In A Row)' },
      { label: 'Nuke LAN Win Streak', value: '31 Consecutive Maps' },
      { label: 'Grand Slam Season 1', value: '$1,000,000 Bonus Won' }
    ],
    weaponModelType: 'trophy'
  },
  {
    id: 'navi-stockholm-undefeated',
    title: 'NAVI’s Flawless Major Run & s1mple’s Crown',
    subtitle: 'The Undefeated Major Run Without Dropping a Single Map',
    playerOrTeam: 'Natus Vincere (NAVI)',
    era: 'cs2-modern',
    year: 2021,
    date: 'November 7, 2021',
    tournament: 'PGL Major Stockholm 2021 Grand Final',
    map: 'de_nuke (19-15 vs G2)',
    quote: '"S1MPLE DOES IT! THE GREATEST PLAYER TO EVER TOUCH COUNTER-STRIKE LIFTS HIS MAJOR TROPHY!"',
    commentators: 'Machine & SPUNJ / Anders & moses',
    story: 'At the PGL Stockholm Major 2021—the first Major in over two years—NAVI delivered the most dominant tournament run in CS history. They did not drop a single map across the entire championship (10-0 map score), and s1mple achieved his crowning career moment with a staggering 1.47 HLTV rating.',
    gameImpact: 'The only team in CS history to win a Major without dropping a single map.',
    videoEmbedId: 'r53mK10nZ4k',
    graffitiTitle: 'The Stockholm Golden Shield',
    graffitiDescription: 'Commemorating the 10-0 undefeated Major masterpiece.',
    starIndex: 9,
    position3D: [0, 0, -154],
    colorAccent: '#f1c40f',
    rosterWinner: {
      teamName: 'Natus Vincere (NAVI)',
      score: '2 - 0 (10-0 Major Map Run)',
      players: [
        { nickname: 's1mple', realName: 'Aleksandr Kostyliev', role: 'Major MVP / AWPer', country: 'Ukraine', countryCode: 'UA', hltvRating: 1.47, highlightStats: 'Stockholm Major MVP' },
        { nickname: 'electronic', realName: 'Denis Sharipov', role: 'Secondary Fragger', country: 'Russia', countryCode: 'RU', hltvRating: 1.28, highlightStats: 'Top 5 player world' },
        { nickname: 'b1t', realName: 'Valeriy Vakhovskiy', role: 'Headshot Prodigy', country: 'Ukraine', countryCode: 'UA', hltvRating: 1.22, highlightStats: '68% Headshot Percentage' },
        { nickname: 'Boombl4', realName: 'Kirill Mikhailov', role: 'In-Game Leader', country: 'Russia', countryCode: 'RU', hltvRating: 1.08, highlightStats: 'Aggressive space creator' },
        { nickname: 'Perfecto', realName: 'Ilya Zalutskiy', role: 'Clutch Anchor', country: 'Russia', countryCode: 'RU', hltvRating: 1.12, highlightStats: 'Highest survival rate in tournament' }
      ]
    },
    stats: [
      { label: 'Map Record at Major', value: '10 - 0 Undefeated' },
      { label: 's1mple Tournament Rating', value: '1.47 HLTV Rating' },
      { label: 'Grand Prize Won', value: '$1,000,000 USD' }
    ],
    weaponModelType: 'trophy'
  },
  {
    id: 'vitality-paris-cs2',
    title: 'Vitality’s Paris Major & The CS2 Dawn',
    subtitle: 'The Final CS:GO Major in Paris and the Sub-Tick Era',
    playerOrTeam: 'Team Vitality / ZywOo, apEX, dupreeh, Spinx, Magisk',
    era: 'cs2-modern',
    year: 2023,
    date: 'May 21, 2023',
    tournament: 'BLAST.tv Paris Major 2023 Grand Final',
    map: 'de_mirage & de_overpass',
    quote: '"ZYWOO! THE CHOSEN ONE IS THE CHAMPION OF THE LAST CS:GO MAJOR IN PARIS!"',
    commentators: 'Machine & SPUNJ / Scrawny & launders',
    story: 'In front of a roaring home crowd in the Accor Arena in Paris, Mathieu "ZywOo" Herbaut and Team Vitality lifted the final CS:GO Major trophy in history without dropping a map in playoffs. This momentous event marked the grand conclusion of the CS:GO era and ushered in Counter-Strike 2.',
    gameImpact: 'Closed the 11-year legacy of CS:GO and passed the torch to Counter-Strike 2 sub-tick and responsive smoke grenades.',
    videoEmbedId: 'r53mK10nZ4k',
    graffitiTitle: 'The Paris Major Golden Crest',
    graffitiDescription: 'The final CS:GO Major trophy before the dawn of CS2.',
    starIndex: 10,
    position3D: [0, 0, -170],
    colorAccent: '#ffd32a',
    rosterWinner: {
      teamName: 'Team Vitality (Paris Major Champions)',
      score: '2 - 0 vs GamerLegion',
      players: [
        { nickname: 'ZywOo', realName: 'Mathieu Herbaut', role: 'The Chosen One / AWPer', country: 'France', countryCode: 'FR', hltvRating: 1.39, highlightStats: 'Paris Major MVP / #1 in World' },
        { nickname: 'apEX', realName: 'Dan Madesclaire', role: 'In-Game Leader', country: 'France', countryCode: 'FR', hltvRating: 1.06, highlightStats: 'Major Champion IGL' },
        { nickname: 'Spinx', realName: 'Lotan Giladi', role: 'Lurker', country: 'Israel', countryCode: 'IL', hltvRating: 1.24, highlightStats: 'First Israeli Major Champion' },
        { nickname: 'Magisk', realName: 'Emil Reif', role: 'Anchor', country: 'Denmark', countryCode: 'DK', hltvRating: 1.18, highlightStats: '4th Major Title' },
        { nickname: 'dupreeh', realName: 'Peter Rasmussen', role: 'Entry Fragger', country: 'Denmark', countryCode: 'DK', hltvRating: 1.10, highlightStats: 'Historic 5th Major Title' }
      ]
    },
    stats: [
      { label: 'Paris Arena Audience', value: '12,000+ Fans Live' },
      { label: 'dupreeh Record', value: '5x Major Champion' },
      { label: 'Transition to CS2', value: 'Final CS:GO Major' }
    ],
    weaponModelType: 'trophy'
  }
];
