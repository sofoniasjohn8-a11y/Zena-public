/**
 * theme.js — design tokens for the ዜና በገና app.
 * Warm ink surfaces with manuscript gold, inspired by Ethiopian
 * illuminated manuscripts: deep ink background, gilded rules and type.
 */

export const COLORS = {
  // Surfaces
  background:   '#0E0C0A',
  surface:      '#17130E',
  surfaceAlt:   '#1E1913',
  surfaceHigh:  '#262019',

  // Brand
  gold:         '#E4B663',
  goldDeep:     '#C08A2E',
  goldSoft:     'rgba(228,182,99,0.12)',
  goldLine:     'rgba(228,182,99,0.22)',
  primary:      '#E4B663',
  primaryDark:  '#C08A2E',

  // Text
  textPrimary:   '#F6F0E4',
  textSecondary: '#AFA28C',
  textMuted:     '#7A6F60',
  textOnDark:    '#F6F0E4',
  textGold:      '#E4B663',

  // Lines & states
  border:       'rgba(228,182,99,0.14)',
  borderStrong: 'rgba(228,182,99,0.38)',
  success:      '#5FBF8C',
  danger:       '#E0645C',
  info:         '#8FB8EE',

  // Levels
  beginner:     '#5FBF8C',
  advanced:     '#D8923F',

  // Navigation
  navBg:        '#131009',
  navActive:    '#E4B663',
  navInactive:  '#7A6F60',
};

export const GRADIENTS = {
  heroScrim: ['rgba(14,12,10,0.10)', 'rgba(14,12,10,0.70)', COLORS.background],
  cardScrim: ['rgba(14,12,10,0.00)', 'rgba(14,12,10,0.88)', '#120F0B'],
  gold:      ['#F2CE8E', COLORS.goldDeep],
  beginner:  ['#20543F', '#12281F'],
  advanced:  ['#5A3A16', '#2A1C0C'],
};

export const SPACING = { xs: 4, sm: 8, md: 12, lg: 16, xl: 24, xxl: 32, huge: 48 };

export const RADIUS = { sm: 10, md: 14, lg: 18, xl: 26, pill: 999 };

export const FONTS = { amharic: 'Nyala' };

/** Centred column width so the app still reads as a phone app on web. */
export const MAX_WIDTH = 560;

export const SHADOW = {
  card: {
    shadowColor: '#000', shadowOpacity: 0.45, shadowRadius: 16,
    shadowOffset: { width: 0, height: 10 }, elevation: 8,
  },
  soft: {
    shadowColor: '#000', shadowOpacity: 0.3, shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 }, elevation: 3,
  },
};
