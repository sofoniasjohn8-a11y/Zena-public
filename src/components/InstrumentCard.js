import React from 'react';
import { View, Image, StyleSheet, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import AppText from './AppText';
import Glyph from './Glyph';
import { COLORS, GRADIENTS, RADIUS, SPACING } from '../constants/theme';

/** Photo tile for one instrument, with a scrim so the label stays readable. */
export default function InstrumentCard({ name, desc, image, onPress }) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.85}>
      <Image source={image} style={StyleSheet.absoluteFill} resizeMode="cover" />
      <LinearGradient colors={GRADIENTS.cardScrim} locations={[0, 0.62, 1]} style={StyleSheet.absoluteFill} />
      <View style={styles.body}>
        <AppText style={styles.name}>{name}</AppText>
        <AppText style={styles.desc} numberOfLines={1}>{desc}</AppText>
      </View>
      <View style={styles.arrow}>
        <Glyph size={12} color={COLORS.background} style={styles.arrowTxt}>→</Glyph>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '48%',
    height: 158,
    borderRadius: RADIUS.lg,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.surface,
  },
  body:     { position: 'absolute', left: SPACING.md, right: SPACING.md, bottom: SPACING.md },
  name:     { fontSize: 18, fontWeight: 'bold', color: COLORS.textPrimary, marginBottom: 2 },
  desc:     { fontSize: 12, color: COLORS.textSecondary },
  arrow:    {
    position: 'absolute', top: SPACING.md, right: SPACING.md,
    width: 24, height: 24, borderRadius: 12,
    alignItems: 'center', justifyContent: 'center',
    backgroundColor: COLORS.gold,
  },
  arrowTxt: { fontWeight: '700' },
});
