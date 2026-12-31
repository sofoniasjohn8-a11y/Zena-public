import React from 'react';
import { View, StyleSheet } from 'react-native';
import AppText from './AppText';
import { COLORS, RADIUS, SPACING, SHADOW } from '../constants/theme';

/** Overlapping stat strip: big gold value, small caption. */
export default function StatsBar({ items, style }) {
  return (
    <View style={[styles.bar, style]}>
      {items.map((item, index) => (
        <React.Fragment key={item.label}>
          {index > 0 && <View style={styles.divider} />}
          <View style={styles.cell}>
            <AppText style={[styles.value, item.color ? { color: item.color } : null]}>
              {item.value}
            </AppText>
            <AppText
              style={styles.label}
              numberOfLines={1}
              adjustsFontSizeToFit
              minimumFontScale={0.7}
            >
              {item.label}
            </AppText>
          </View>
        </React.Fragment>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    backgroundColor: COLORS.surfaceAlt,
    marginHorizontal: SPACING.xl,
    borderRadius: RADIUS.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingVertical: SPACING.lg,
    ...SHADOW.card,
  },
  cell:     { flex: 1, alignItems: 'center', paddingHorizontal: 2 },
  divider:  { width: StyleSheet.hairlineWidth, backgroundColor: COLORS.goldLine, marginVertical: 4 },
  value:    { fontSize: 23, fontWeight: '800', color: COLORS.gold, marginBottom: 5 },
  label:    { fontSize: 12, color: COLORS.textSecondary, fontWeight: '600', textAlign: 'center' },
});
