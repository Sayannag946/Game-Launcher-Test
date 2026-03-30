import { derived, get, writable } from 'svelte/store';

export type AccentTone = 'gold' | 'olive' | 'silver';
export type PlatformType = 'steam' | 'epic' | 'local' | 'suggested' | 'wishlist';
export type GameStatus = 'want' | 'playing' | 'played' | 'none';
export type ResumeState = 'resume' | 'restart';

export interface GameMetric {
  label: string;
  value: string;
}

export interface ImportedGameResult {
  id: string;
  title: string;
  path: string;
  platform: 'steam' | 'epic';
}

export interface Game {
  id: string;
  title: string;
  hours: string;
  platform: string;
  platformType?: PlatformType;
  genres: string;
  rating: string;
  coop: string;
  completion: string;
  cover: string;
  hero?: string;
  accent: AccentTone;
  accentHex?: string;
  path?: string;
  savePath?: string;
  lastPlayed?: string;
  totalPlaytime?: string;
  syncStatus?: string;
  blurb?: string;
  genreLabel?: string;
  inLibrary?: boolean;
  featured?: boolean;
  inRecommendations?: boolean;
  similarIds?: string[];
  metrics?: GameMetric[];
  status?: GameStatus;
  favorite?: boolean;
  cloudSyncEnabled?: boolean;
  launchOptions?: string;
  tags?: string[];
  hiddenFromContinue?: boolean;
  resumeState?: ResumeState;
}

function slugify(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function parseHours(value: string) {
  const match = value.match(/\d+/);
  return match ? parseInt(match[0], 10) : 0;
}

function buildImportedGame(input: ImportedGameResult): Game {
  const platformLabel = input.platform === 'steam' ? 'Steam' : 'Epic';

  return {
    id: input.id || slugify(input.title),
    title: input.title,
    hours: '0h',
    platform: platformLabel,
    platformType: input.platform,
    genres: 'Uncategorized',
    rating: '0.0',
    coop: 'Unknown',
    completion: 'Unknown',
    cover: '/mock/elden-card.png',
    accent: input.platform === 'steam' ? 'gold' : 'silver',
    accentHex: input.platform === 'steam' ? '#b69b57' : '#d6d7dc',
    path: input.path,
    inLibrary: true,
    status: 'none',
    favorite: false,
    cloudSyncEnabled: false,
    tags: [],
    genreLabel: `${platformLabel} • New import`,
    resumeState: 'resume'
  };
}

const seedGames: Game[] = [
  {
    id: 'sekiro',
    title: 'Sekiro: Shadows Die Twice',
    hours: '9h',
    platform: 'Steam',
    genres: 'Action • Adventure • RPG',
    rating: '9.1',
    coop: 'No',
    completion: 'Single player',
    cover: '/mock/sekiro-card.png',
    hero: '/mock/home-hero.png',
    accent: 'gold',
    featured: true,
    inLibrary: true,
    path: 'C:\\Games\\Sekiro\\sekiro.exe',
    lastPlayed: '1hr 26m',
    totalPlaytime: '102hr 59m',
    syncStatus: 'Up to date',
    blurb: 'A harsh, elegant action adventure with demanding swordplay.',
    genreLabel: 'Action • 9.1',
    similarIds: ['ghost-tsushima', 'nioh2', 'witcher3', 'hades', 'stardew'],
    metrics: [
      { label: 'Last Play', value: '1hr 26m' },
      { label: 'Total Play', value: '102hr 59m' },
      { label: 'Genres', value: 'Action • Adventure • RPG' },
      { label: 'Path', value: 'C:\\Games\\Sekiro\\sekiro.exe' },
      { label: 'Cloud Sync', value: 'Up to date' }
    ]
  },
  {
    id: 'cs2',
    title: 'Counter Strike 2',
    hours: '1109h',
    platform: 'Steam',
    genres: 'Action',
    rating: '8.5',
    coop: 'Yes',
    completion: 'Multiplayer',
    cover: '/mock/cs2-card.png',
    accent: 'silver',
    inLibrary: true,
    genreLabel: 'Action • 8.5'
  },
  {
    id: 'satisfactory',
    title: 'Satisfactory',
    hours: '215h',
    platform: 'Local',
    genres: 'Automation • Building',
    rating: '8.7',
    coop: 'Yes',
    completion: 'Sandbox',
    cover: '/mock/satisfactory-card.png',
    accent: 'silver',
    inLibrary: true,
    genreLabel: 'Sandbox • 8.7'
  },
  {
    id: 'hades',
    title: 'Hades',
    hours: '12h',
    platform: 'Steam',
    genres: 'Action • Roguelite',
    rating: '9.2',
    coop: 'No',
    completion: 'Single player',
    cover: '/mock/hades-card.png',
    accent: 'gold',
    inLibrary: true,
    genreLabel: 'Action • 9.2'
  },
  {
    id: 'gta-vi',
    title: 'Grand Theft Auto VI',
    hours: '1h',
    platform: 'Steam',
    genres: 'Open World • Crime',
    rating: '9.0',
    coop: 'No',
    completion: 'Story',
    cover: '/mock/uncharted-card.png',
    accent: 'silver',
    inLibrary: true,
    genreLabel: 'Open World • 9.0'
  },
  {
    id: 'rust',
    title: 'Rust',
    hours: '2h',
    platform: 'Steam',
    genres: 'Survival • Shooter',
    rating: '7.8',
    coop: 'Yes',
    completion: 'Persistent',
    cover: '/mock/rust-card.png',
    accent: 'silver',
    inLibrary: true,
    genreLabel: 'Survival • 7.8'
  },
  {
    id: 'stardew',
    title: 'Stardew Valley',
    hours: '256h',
    platform: 'Local',
    genres: 'RPG • Survival • Simulation',
    rating: '8.2',
    coop: 'Yes',
    completion: 'Single player',
    cover: '/mock/stardew-card.png',
    hero: '/mock/stardew-hero.png',
    accent: 'gold',
    inLibrary: true,
    genreLabel: 'RPG • 8.2',
    path: 'C:\\Windows\\System32\\notepad.exe',
    similarIds: ['coral-island', 'sun-haven', 'sandrock', 'roots-of-pacha', 'terraria']
  },
  {
    id: 'ghost-yotei',
    title: 'Ghost of Yotei',
    hours: '0h',
    platform: 'Wishlist',
    genres: 'Action • Adventure • RPG',
    rating: '9.1',
    coop: 'No',
    completion: 'Single player',
    cover: '/mock/ghost-tsushima-card.png',
    hero: '/mock/ghost-hero.png',
    accent: 'olive',
    inRecommendations: true,
    genreLabel: 'Adventure • 9.1',
    similarIds: ['ghost-tsushima', 'sekiro', 'nioh2', 'witcher3', 'horizon-fw']
  },
  {
    id: 'elden-ring',
    title: 'Elden Ring',
    hours: '0h',
    platform: 'Suggested',
    genres: 'Action • Fantasy',
    rating: '9.0',
    coop: 'Yes',
    completion: 'Open world',
    cover: '/mock/elden-card.png',
    accent: 'gold',
    inRecommendations: true,
    genreLabel: 'Action • 9.0'
  },
  {
    id: 'rdr2',
    title: 'Red Dead Redemption 2',
    hours: '0h',
    platform: 'Suggested',
    genres: 'RPG • Western',
    rating: '8.8',
    coop: 'Yes',
    completion: 'Open world',
    cover: '/mock/rdr2-card.png',
    accent: 'gold',
    inRecommendations: true,
    genreLabel: 'RPG • 8.8'
  },
  {
    id: 'hollow-knight',
    title: 'Hollow Knight',
    hours: '0h',
    platform: 'Suggested',
    genres: 'Action • Metroidvania',
    rating: '9.2',
    coop: 'No',
    completion: 'Single player',
    cover: '/mock/hollow-knight-card.png',
    accent: 'silver',
    inRecommendations: true,
    genreLabel: 'Action • 9.2'
  },
  {
    id: 'cyberpunk-2077',
    title: 'Cyberpunk 2077',
    hours: '0h',
    platform: 'Suggested',
    genres: 'Action • RPG • Open World',
    rating: '7.9',
    coop: 'Yes',
    completion: 'Single player',
    cover: '/mock/cyberpunk-card.png',
    hero: '/mock/cyberpunk-hero.png',
    accent: 'silver',
    inRecommendations: true,
    genreLabel: 'Open World • 7.9',
    similarIds: ['deus-ex', 'the-ascent', 'ghostrunner-2', 'observer', 'cloudpunk']
  },
  {
    id: 'uncharted-4',
    title: 'Uncharted 4',
    hours: '0h',
    platform: 'Suggested',
    genres: 'Adventure',
    rating: '9.1',
    coop: 'No',
    completion: 'Story',
    cover: '/mock/uncharted-card.png',
    accent: 'silver',
    inRecommendations: true,
    genreLabel: 'Adventure • 9.1'
  },
  {
    id: 'valorant',
    title: 'Valorant',
    hours: '0h',
    platform: 'Suggested',
    genres: 'Action',
    rating: '8.0',
    coop: 'Yes',
    completion: 'Competitive',
    cover: '/mock/valorant-card.png',
    accent: 'silver',
    inRecommendations: true,
    genreLabel: 'Action • 8.0'
  },
  {
    id: 'battlefield-2042',
    title: 'Battlefield 2042',
    hours: '0h',
    platform: 'Suggested',
    genres: 'Action',
    rating: '8.2',
    coop: 'Yes',
    completion: 'Competitive',
    cover: '/mock/battlefield-card.png',
    accent: 'silver',
    inRecommendations: true,
    genreLabel: 'Action • 8.2'
  },
  {
    id: 'ori',
    title: 'Ori and the Blind Forest',
    hours: '0h',
    platform: 'Suggested',
    genres: 'Adventure',
    rating: '9.2',
    coop: 'No',
    completion: 'Single player',
    cover: '/mock/ori-card.png',
    accent: 'silver',
    inRecommendations: true,
    genreLabel: 'Adventure • 9.2'
  },
  {
    id: 'forza-horizon-6',
    title: 'Forza Horizon 6',
    hours: '0h',
    platform: 'Suggested',
    genres: 'Open World',
    rating: '7.9',
    coop: 'Yes',
    completion: 'Racing',
    cover: '/mock/forza-card.png',
    accent: 'silver',
    inRecommendations: true,
    genreLabel: 'Open World • 7.9'
  },
  {
    id: 'modern-warfare',
    title: 'Call of Duty: Modern Warfare',
    hours: '0h',
    platform: 'Suggested',
    genres: 'Action',
    rating: '8.9',
    coop: 'Yes',
    completion: 'Shooter',
    cover: '/mock/cod-card.png',
    accent: 'silver',
    inRecommendations: true,
    genreLabel: 'Action • 8.9'
  },
  {
    id: 'it-takes-two',
    title: 'It Takes Two',
    hours: '0h',
    platform: 'Suggested',
    genres: 'Adventure',
    rating: '8.2',
    coop: 'Yes',
    completion: 'Co-op',
    cover: '/mock/it-takes-two-card.png',
    accent: 'gold',
    inRecommendations: true,
    genreLabel: 'Adventure • 8.2'
  },
  {
    id: 'sea-of-thieves',
    title: 'Sea of Thieves',
    hours: '0h',
    platform: 'Suggested',
    genres: 'Adventure',
    rating: '7.8',
    coop: 'Yes',
    completion: 'Multiplayer',
    cover: '/mock/sea-of-thieves-card.png',
    accent: 'gold',
    inRecommendations: true,
    genreLabel: 'Adventure • 7.8'
  },
  {
    id: 'a-way-out',
    title: 'A Way Out',
    hours: '0h',
    platform: 'Suggested',
    genres: 'Action',
    rating: '8.8',
    coop: 'Yes',
    completion: 'Co-op story',
    cover: '/mock/a-way-out-card.png',
    accent: 'gold',
    inRecommendations: true,
    genreLabel: 'Action • 8.8'
  },
  {
    id: 'no-mans-sky',
    title: "No Man's Sky",
    hours: '0h',
    platform: 'Suggested',
    genres: 'Adventure',
    rating: '7.5',
    coop: 'Yes',
    completion: 'Exploration',
    cover: '/mock/nomanssky-card.png',
    accent: 'silver',
    inRecommendations: true,
    genreLabel: 'Adventure • 7.5'
  },
  {
    id: 'ghost-tsushima',
    title: 'Ghost of Tsushima: Director’s Cut',
    hours: '0h',
    platform: 'Suggested',
    genres: 'Adventure',
    rating: '9.2',
    coop: 'No',
    completion: 'Single player',
    cover: '/mock/ghost-tsushima-card.png',
    accent: 'olive',
    genreLabel: 'Adventure • 9.2'
  },
  {
    id: 'nioh2',
    title: 'Nioh 2',
    hours: '0h',
    platform: 'Suggested',
    genres: 'Action',
    rating: '8.7',
    coop: 'Yes',
    completion: 'Single player',
    cover: '/mock/nioh2-card.png',
    accent: 'olive',
    genreLabel: 'Action • 8.7'
  },
  {
    id: 'witcher3',
    title: 'The Witcher 3: Wild Hunt',
    hours: '0h',
    platform: 'Suggested',
    genres: 'RPG',
    rating: '8.9',
    coop: 'No',
    completion: 'Story',
    cover: '/mock/witcher3-card.png',
    accent: 'silver',
    genreLabel: 'RPG • 8.9'
  },
  {
    id: 'horizon-fw',
    title: 'Horizon Forbidden West',
    hours: '0h',
    platform: 'Suggested',
    genres: 'Adventure',
    rating: '8.8',
    coop: 'No',
    completion: 'Story',
    cover: '/mock/roots-pacha-card.png',
    accent: 'gold',
    genreLabel: 'Adventure • 8.8'
  },
  {
    id: 'coral-island',
    title: 'Coral Island',
    hours: '0h',
    platform: 'Suggested',
    genres: 'Simulation',
    rating: '8.5',
    coop: 'No',
    completion: 'Single player',
    cover: '/mock/coral-island-card.png',
    accent: 'gold',
    genreLabel: 'Simulation • 8.5'
  },
  {
    id: 'sun-haven',
    title: 'Sun Haven',
    hours: '0h',
    platform: 'Suggested',
    genres: 'RPG',
    rating: '8.0',
    coop: 'Yes',
    completion: 'Single player',
    cover: '/mock/sun-haven-card.png',
    accent: 'gold',
    genreLabel: 'RPG • 8.0'
  },
  {
    id: 'sandrock',
    title: 'My Time at Sandrock',
    hours: '0h',
    platform: 'Suggested',
    genres: 'Simulation',
    rating: '8.0',
    coop: 'No',
    completion: 'Single player',
    cover: '/mock/sandrock-card.png',
    accent: 'gold',
    genreLabel: 'Simulation • 8.0'
  },
  {
    id: 'roots-of-pacha',
    title: 'Roots of Pacha',
    hours: '0h',
    platform: 'Suggested',
    genres: 'Simulation',
    rating: '8.5',
    coop: 'Yes',
    completion: 'Single player',
    cover: '/mock/roots-pacha-card.png',
    accent: 'gold',
    genreLabel: 'Simulation • 8.5'
  },
  {
    id: 'terraria',
    title: 'Terraria',
    hours: '0h',
    platform: 'Suggested',
    genres: 'Action',
    rating: '9.0',
    coop: 'Yes',
    completion: 'Sandbox',
    cover: '/mock/stardew-card.png',
    accent: 'gold',
    genreLabel: 'Action • 9.0'
  },
  {
    id: 'deus-ex',
    title: 'Deus Ex: Mankind Divided',
    hours: '0h',
    platform: 'Suggested',
    genres: 'Action',
    rating: '8.5',
    coop: 'No',
    completion: 'Single player',
    cover: '/mock/deus-ex-card.png',
    accent: 'silver',
    genreLabel: 'Action • 8.5'
  },
  {
    id: 'the-ascent',
    title: 'The Ascent',
    hours: '0h',
    platform: 'Suggested',
    genres: 'Action',
    rating: '8.0',
    coop: 'Yes',
    completion: 'Single player',
    cover: '/mock/ascent-card.png',
    accent: 'silver',
    genreLabel: 'Action • 8.0'
  },
  {
    id: 'ghostrunner-2',
    title: 'Ghostrunner 2',
    hours: '0h',
    platform: 'Suggested',
    genres: 'Action',
    rating: '8.0',
    coop: 'No',
    completion: 'Single player',
    cover: '/mock/ghostrunner-card.png',
    accent: 'silver',
    genreLabel: 'Action • 8.0'
  },
  {
    id: 'observer',
    title: 'Observer: System Redux',
    hours: '0h',
    platform: 'Suggested',
    genres: 'Horror',
    rating: '7.8',
    coop: 'No',
    completion: 'Single player',
    cover: '/mock/observer-card.png',
    accent: 'silver',
    genreLabel: 'Horror • 7.8'
  },
  {
    id: 'cloudpunk',
    title: 'Cloudpunk',
    hours: '0h',
    platform: 'Suggested',
    genres: 'Adventure',
    rating: '7.5',
    coop: 'No',
    completion: 'Single player',
    cover: '/mock/cyberpunk-card.png',
    accent: 'silver',
    genreLabel: 'Adventure • 7.5'
  }
];

function inferPlatformType(platform: string): PlatformType {
  const normalized = platform.toLowerCase();

  if (normalized.includes('steam')) return 'steam';
  if (normalized.includes('epic')) return 'epic';
  if (normalized.includes('wishlist')) return 'wishlist';
  if (normalized.includes('suggested')) return 'suggested';
  return 'local';
}

function normalizeGame(game: Game, index: number): Game {
  const accentHexMap: Record<AccentTone, string> = {
    gold: '#b69b57',
    olive: '#8a9a54',
    silver: '#d6d7dc'
  };

  const defaultStatus: GameStatus =
    parseHours(game.hours) > 50 ? 'played' : parseHours(game.hours) > 0 ? 'playing' : 'want';

  return {
    ...game,
    platformType: game.platformType || inferPlatformType(game.platform),
    accentHex: game.accentHex || accentHexMap[game.accent],
    status: game.status || defaultStatus,
    favorite: game.favorite ?? index < 4,
    cloudSyncEnabled: game.cloudSyncEnabled ?? Boolean(game.syncStatus),
    tags: game.tags || [],
    resumeState: game.resumeState || (parseHours(game.hours) > 0 ? 'resume' : 'restart')
  };
}

export const allGames = seedGames.map(normalizeGame);

export const featuredGameId = 'sekiro';
export const homeRecentIds = ['sekiro', 'cs2', 'satisfactory', 'hades', 'gta-vi'];
export const homeExploreIds = ['elden-ring', 'rdr2', 'hollow-knight', 'cyberpunk-2077', 'uncharted-4'];
export const libraryOrderIds = ['sekiro', 'cs2', 'satisfactory', 'hades', 'gta-vi', 'rust', 'stardew'];
export const explorePrimaryIds = [
  'elden-ring',
  'rdr2',
  'hollow-knight',
  'cyberpunk-2077',
  'uncharted-4',
  'valorant',
  'battlefield-2042',
  'ori',
  'forza-horizon-6',
  'modern-warfare'
];
export const exploreSecondaryIds = [
  'it-takes-two',
  'sea-of-thieves',
  'a-way-out',
  'elden-ring',
  'no-mans-sky'
];

function createGameStore() {
  const { subscribe, update, set } = writable<Game[]>(allGames);

  return {
    subscribe,
    reset: () => set(allGames),
    toggleFavorite: (id: string) =>
      update((items) =>
        items.map((game) => (game.id === id ? { ...game, favorite: !game.favorite } : game))
      ),
    setStatus: (id: string, status: GameStatus) =>
      update((items) =>
        items.map((game) =>
          game.id === id ? { ...game, status, hiddenFromContinue: false } : game
        )
      ),
    toggleCloudSync: (id: string) =>
      update((items) =>
        items.map((game) =>
          game.id === id
            ? {
                ...game,
                cloudSyncEnabled: !game.cloudSyncEnabled,
                syncStatus: !game.cloudSyncEnabled ? 'Sync enabled' : 'Sync paused'
              }
            : game
        )
      ),
    setLaunchOptions: (id: string, launchOptions: string) =>
      update((items) =>
        items.map((game) => (game.id === id ? { ...game, launchOptions } : game))
      ),
    updateDetails: (
      id: string,
      payload: Partial<Pick<Game, 'title' | 'path' | 'tags' | 'cover' | 'savePath'>>
    ) =>
      update((items) => items.map((game) => (game.id === id ? { ...game, ...payload } : game))),
    removeFromLibrary: (id: string) =>
      update((items) => items.filter((game) => game.id !== id)),
    hideFromContinuePlaying: (id: string) =>
      update((items) =>
        items.map((game) => (game.id === id ? { ...game, hiddenFromContinue: true } : game))
      ),
    addImportedGames: (imports: ImportedGameResult[]) =>
      update((items) => {
        const seen = new Set(
          items.flatMap((game) => [game.id.toLowerCase(), (game.path || '').toLowerCase()])
        );

        const additions = imports
          .filter((item) => {
            const byId = item.id.toLowerCase();
            const byPath = item.path.toLowerCase();
            return !seen.has(byId) && !seen.has(byPath);
          })
          .map(buildImportedGame);

        return [...items, ...additions];
      })
  };
}

export const games = createGameStore();
export const favoriteGames = derived(games, ($games) => $games.filter((game) => game.favorite));
export const continuePlayingGames = derived(games, ($games) =>
  $games.filter((game) => !game.hiddenFromContinue && parseHours(game.hours) > 0).slice(0, 5)
);
export const playingGames = derived(games, ($games) =>
  $games.filter((game) => game.status === 'playing')
);

export function getAllGames() {
  return get(games);
}

export function getGameById(id: string) {
  return get(games).find((game) => game.id === id);
}

export function getGamesByIds(ids: string[]) {
  const items = get(games);
  return ids
    .map((id) => items.find((game) => game.id === id))
    .filter((game): game is Game => Boolean(game));
}

export function hasDuplicateGame(candidate: ImportedGameResult) {
  const items = get(games);
  return items.some(
    (game) =>
      game.id.toLowerCase() === candidate.id.toLowerCase() ||
      (game.path && game.path.toLowerCase() === candidate.path.toLowerCase())
  );
}
