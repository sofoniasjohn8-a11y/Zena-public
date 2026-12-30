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
      lyrics:   (s.lyrics   ?? []).join('\n'),
    });
  }

  return songs;
}

export const ALL_SONGS = buildSongs();

export const countByLevel = level => ALL_SONGS.filter(s => s.level === level).length;

// ─── Category tints on the ink background ─────────────────────────────────────
const CATEGORY_TINTS = {
  'ሰላምታ':          { text: '#8FB8EE', bg: 'rgba(143,184,238,0.14)', border: 'rgba(143,184,238,0.38)' },
  'ትዝታ':           { text: '#7ED0A5', bg: 'rgba(126,208,165,0.14)', border: 'rgba(126,208,165,0.38)' },
  'ቸርነት':          { text: '#E4B663', bg: 'rgba(228,182,99,0.14)',  border: 'rgba(228,182,99,0.38)' },
  'ዝማሬ':           { text: '#E4B663', bg: 'rgba(228,182,99,0.14)',  border: 'rgba(228,182,99,0.38)' },
  'ንዑስ ትዝታ ቅኝት': { text: '#7ED0A5', bg: 'rgba(126,208,165,0.14)', border: 'rgba(126,208,165,0.38)' },
  'ባቲ ቅኝት':       { text: '#8FB8EE', bg: 'rgba(143,184,238,0.14)', border: 'rgba(143,184,238,0.38)' },
  'አምባሰል ቅኝት':   { text: '#E4B663', bg: 'rgba(228,182,99,0.14)',  border: 'rgba(228,182,99,0.38)' },
  'ግርፍ':           { text: '#E88B85', bg: 'rgba(232,139,133,0.14)', border: 'rgba(232,139,133,0.38)' },
  'በተማሪዎች የሚሰራ': { text: '#B9A6F0', bg: 'rgba(185,166,240,0.14)', border: 'rgba(185,166,240,0.38)' },
};

const DEFAULT_TINT = { text: '#E4B663', bg: 'rgba(228,182,99,0.14)', border: 'rgba(228,182,99,0.38)' };

export const categoryTint = category => CATEGORY_TINTS[category] ?? DEFAULT_TINT;
