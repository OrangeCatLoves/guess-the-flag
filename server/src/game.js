// --- backend/game.js ---
const fs   = require('fs');
const path = require('path');

// Genre configurations
const GENRES = {
  countries: {
    name: 'Country Flags',
    flagsDir: 'flags/countries',
    answersFile: 'answers-countries.json',
    dbScoreColumn: 'best_solo_score',
    dbLastScoreColumn: 'last_best_solo_score'
  },
  territories: {
    name: 'Territories & Dependencies',
    flagsDir: 'flags/territories',
    answersFile: 'answers-territories.json',
    dbScoreColumn: 'best_territories_score',
    dbLastScoreColumn: 'last_best_territories_score'
  },
  japan: {
    name: 'Japanese Prefectures',
    flagsDir: 'flags/japan',
    answersFile: 'answers-japan.json',
    dbScoreColumn: 'best_japan_score',
    dbLastScoreColumn: 'last_best_japan_score'
  },
  'us-states': {
    name: 'US State Flags',
    flagsDir: 'flags/us-states',
    answersFile: 'answers-us-states.json',
    dbScoreColumn: 'best_us_states_score',
    dbLastScoreColumn: 'last_best_us_states_score'
  },
  european: {
    name: 'European Regional',
    flagsDir: 'flags/european',
    answersFile: 'answers-european.json',
    dbScoreColumn: 'best_european_score',
    dbLastScoreColumn: 'last_best_european_score'
  }
};

// preload hints (shared across all genres for now)
const hintsJson = JSON.parse(
  fs.readFileSync(path.join(__dirname, '../assets/hints.json'), 'utf8')
);

// Load flags for a specific genre
function loadGenreFlags(genreKey) {
  const genre = GENRES[genreKey];
  if (!genre) {
    console.error(`Unknown genre: ${genreKey}`);
    return { flags: [], flagsByCode: new Map() };
  }

  const answersPath = path.join(__dirname, '../assets', genre.answersFile);
  const flagsDirPath = path.join(__dirname, '../assets', genre.flagsDir);

  // Check if answers file exists
  if (!fs.existsSync(answersPath)) {
    console.warn(`Answers file not found for genre ${genreKey}: ${answersPath}`);
    return { flags: [], flagsByCode: new Map() };
  }

  // Check if flags directory exists
  if (!fs.existsSync(flagsDirPath)) {
    console.warn(`Flags directory not found for genre ${genreKey}: ${flagsDirPath}`);
    return { flags: [], flagsByCode: new Map() };
  }

  const answersJson = JSON.parse(fs.readFileSync(answersPath, 'utf8'));

  const flags = fs.readdirSync(flagsDirPath).map(f => {
    const code = path.basename(f, path.extname(f));
    const rawHints = hintsJson[code] || [];
    return {
      code,
      imagePath: `/assets/${genre.flagsDir}/${f}`,
      hints: rawHints,
      answers: (answersJson[code] || []).map(a => a.trim())
    };
  });

  const flagsByCode = new Map(flags.map(f => [f.code, f]));

  return { flags, flagsByCode };
}

// Pre-load all genres
const genreData = {};
for (const genreKey of Object.keys(GENRES)) {
  genreData[genreKey] = loadGenreFlags(genreKey);
  console.log(`Loaded ${genreData[genreKey].flags.length} flags for genre: ${genreKey}`);
}

// Legacy exports for backward compatibility (countries)
const { flags, flagsByCode } = genreData.countries;

function getRandomFlag(genreKey = 'countries') {
  const data = genreData[genreKey] || genreData.countries;
  return data.flags[Math.floor(Math.random() * data.flags.length)];
}

// Get flags for a specific genre
function getGenreFlags(genreKey) {
  return genreData[genreKey] || genreData.countries;
}

// Get genre configuration
function getGenreConfig(genreKey) {
  return GENRES[genreKey] || GENRES.countries;
}

// Get all available genres
function getAvailableGenres() {
  return Object.keys(GENRES).map(key => ({
    key,
    ...GENRES[key],
    flagCount: genreData[key]?.flags.length || 0
  }));
}

module.exports = {
  getRandomFlag,
  flags,
  flagsByCode,
  getGenreFlags,
  getGenreConfig,
  getAvailableGenres,
  GENRES
};
