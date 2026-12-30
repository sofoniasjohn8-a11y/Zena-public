import React from 'react';
import { View, StyleSheet } from 'react-native';
import AppText from './AppText';
import { COLORS, SPACING } from '../constants/theme';

/** Screen title block: gold eyebrow, large Amharic title, subtitle and gilded rule. */
export default function ScreenHeader({ eyebrow, title, subtitle, left, right, style }) {
  return (
    <View style={[styles.wrap, style]}>
      <View style={styles.row}>
        {left}
        <View style={styles.textBlock}>
          {eyebrow ? <AppText style={styles.eyebrow}>{eyebrow}</AppText> : null}
          {title ? <AppText style={styles.title}>{title}</AppText> : null}
          {subtitle ? <AppText style={styles.subtitle}>{subtitle}</AppText> : null}
        </View>
        {right}
      </View>
      <View style={styles.rule}>
        <View style={styles.ruleLine} />
        <View style={styles.ruleDiamond} />
        <View style={styles.ruleLine} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap:        { paddingHorizontal: SPACING.xl, paddingTop: SPACING.lg },
  row:         { flexDirection: 'row', alignItems: 'center', gap: SPACING.md },
  textBlock:   { flex: 1 },
  eyebrow:     {
    fontSize: 11, fontWeight: '700', color: COLORS.goldDeep,
    letterSpacing: 1.2, marginBottom: 6,
  },
  title:       { fontSize: 27, fontWeight: 'bold', color: COLORS.textPrimary, letterSpacing: 0.4 },
  subtitle:    { fontSize: 13, color: COLORS.textSecondary, marginTop: 5 },
  rule:        { flexDirection: 'row', alignItems: 'center', gap: SPACING.sm, marginTop: SPACING.lg },
  ruleLine:    { flex: 1, height: StyleSheet.hairlineWidth, backgroundColor: COLORS.goldLine },
  ruleDiamond: { width: 6, height: 6, backgroundColor: COLORS.gold, transform: [{ rotate: '45deg' }], opacity: 0.8 },
});
