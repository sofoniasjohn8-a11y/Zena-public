/**
 * songLibrary.js — bundled song data, flattened for the library screen.
 * Beginner songs come from begena_songs.json, advanced from advance_songs.json.
 */
import BEGENA_SONGS_RAW from './begena_songs.json';
import ADVANCE_SONGS_RAW from './advance_songs.json';

export const LEVELS = {
  BEGINNER: 'ለጀማሪ',
  ADVANCED: 'ለአድቫንስ',
};

export const ALL_FILTER = 'ሁሉም';

function buildSongs() {
  const songs = [];

  // Beginner songs from begena_songs.json
  for (const s of (BEGENA_SONGS_RAW ?? [])) {
    songs.push({
      id:       `b_${s.title}`,
      title:    s.title   ?? '',
      singer:   s.author  ?? '',
      category: s.scale   ?? 'ዝማሬ',
      level:    LEVELS.BEGINNER,
      qegnet:   (s.notation ?? []).join('\n'),
      number:   (s.number  ?? []).join('\n'),
      lyrics:   (s.lyrics   ?? []).join('\n'),
    });
  }

  // Advance songs from advance_songs.json (flat array)
  for (const s of (ADVANCE_SONGS_RAW ?? [])) {
    songs.push({
      id:       `a_${s.id}`,
      title:    s.title   ?? '',
      singer:   s.author  ?? '',
      category: s.scale   ?? 'ዝማሬ',
      level:    LEVELS.ADVANCED,
      qegnet:   (s.notation ?? []).join('\n'),
      number:   (s.number  ?? []).join('\n'),
      lyrics:   (s.lyrics   ?? []).join('\n'),
    });
  }

  return songs;
}

export const ALL_SONGS = buildSongs();

export const countByLevel = level => ALL_SONGS.filter(s => s.level === level).length;

// ─── Category tints on the ink background ─────────────────────────────────────
// Warm manuscript tones only: gold, bronze and sand keep the library in the
// same ink-and-gold family as the rest of the app.
const TONE = {
  gold:   { text: '#E4B663', bg: 'rgba(228,182,99,0.13)',  border: 'rgba(228,182,99,0.34)' },
  bronze: { text: '#D8923F', bg: 'rgba(216,146,63,0.13)',  border: 'rgba(216,146,63,0.32)' },
  sand:   { text: '#CBB08A', bg: 'rgba(203,176,138,0.12)', border: 'rgba(203,176,138,0.30)' },
};

const CATEGORY_TINTS = {
  'ሰላምታ':          TONE.gold,
  'ትዝታ':           TONE.bronze,
  'ቸርነት':          TONE.sand,
  'ዝማሬ':           TONE.gold,
  'ንዑስ ትዝታ ቅኝት': TONE.bronze,
  'ባቲ ቅኝት':       TONE.gold,
  'አምባሰል ቅኝት':   TONE.bronze,
  'ግርፍ':           TONE.sand,
  'በተማሪዎች የሚሰራ': TONE.sand,
  'አምባሰል':         TONE.gold,
  'ባቲ':            TONE.bronze,
  'ንዑስ ዋኔን':      TONE.bronze,
};

const DEFAULT_TINT = TONE.gold;

export const categoryTint = category => CATEGORY_TINTS[category] ?? DEFAULT_TINT;
