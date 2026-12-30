import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import AppText from './AppText';
import Glyph from './Glyph';
import { COLORS, RADIUS, SPACING } from '../constants/theme';
import { categoryTint } from '../data/songLibrary';

/** One song row in the library list — gilded ink card. */
export default function SongCard({ song, onPress }) {
  const tint = categoryTint(song.category);

  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.85}>
      <View style={[styles.rule, { backgroundColor: tint.text }]} />

      <View style={styles.note}>
        <Glyph size={15} color={COLORS.gold}>♪</Glyph>
      </View>

      <View style={styles.body}>
        <AppText style={styles.title} numberOfLines={1}>{song.title}</AppText>
        {song.singer ? (
          <AppText style={styles.meta} numberOfLines={1}>{song.singer}</AppText>
        ) : null}
        {song.qegnet ? (
          <AppText style={styles.qegnet} numberOfLines={1}>{song.qegnet.split('\n')[0]}</AppText>
        ) : null}
      </View>

      <View style={styles.right}>
        <View style={[styles.badge, { backgroundColor: tint.bg, borderColor: tint.border }]}>
          <AppText style={[styles.badgeTxt, { color: tint.text }]}>{song.category}</AppText>
        </View>
        <Glyph size={16} color={COLORS.goldDeep}>›</Glyph>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.md,
    marginBottom: SPACING.sm,
    overflow: 'hidden',
  },
  rule:     { position: 'absolute', left: 0, top: 0, bottom: 0, width: 2, opacity: 0.55 },
  note:     {
    width: 38, height: 38, borderRadius: RADIUS.md, alignItems: 'center', justifyContent: 'center',
    backgroundColor: COLORS.goldSoft, borderWidth: 1, borderColor: COLORS.borderStrong,
  },
  body:     { flex: 1 },
  title:    { fontSize: 16, fontWeight: 'bold', color: COLORS.textPrimary, marginBottom: 3 },
  meta:     { fontSize: 12, color: COLORS.textSecondary, marginBottom: 2 },
  qegnet:   { fontSize: 12, color: COLORS.goldDeep, fontWeight: '700' },
  right:    { alignItems: 'flex-end', gap: SPACING.sm },
  badge:    { paddingHorizontal: 9, paddingVertical: 3, borderRadius: RADIUS.pill, borderWidth: 1 },
  badgeTxt: { fontSize: 10, fontWeight: '700' },
});
