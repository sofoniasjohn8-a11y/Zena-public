import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import AppText from './AppText';
import { COLORS, RADIUS, SPACING } from '../constants/theme';

/** Small gold eyebrow + section title, with an optional action pill. */
export default function SectionHeader({ eyebrow, title, action, style }) {
  return (
    <View style={[styles.row, style]}>
      <View style={styles.textBlock}>
        {eyebrow ? <AppText style={styles.eyebrow}>{eyebrow}</AppText> : null}
        {title ? <AppText style={styles.title}>{title}</AppText> : null}
      </View>
      {action ? (
        <TouchableOpacity style={styles.action} onPress={action.onPress} activeOpacity={0.75}>
          <AppText style={styles.actionTxt}>{action.label}</AppText>
        </TouchableOpacity>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  row:       { flexDirection: 'row', alignItems: 'center', gap: SPACING.md },
  textBlock: { flex: 1 },
  eyebrow:   {
    fontSize: 11, fontWeight: '700', color: COLORS.goldDeep,
    letterSpacing: 1.2, marginBottom: 4,
  },
  title:     { fontSize: 20, fontWeight: 'bold', color: COLORS.textPrimary, letterSpacing: 0.3 },
  action:    {
    paddingHorizontal: 14, paddingVertical: 7,
    borderRadius: RADIUS.pill, borderWidth: 1, borderColor: COLORS.borderStrong,
    backgroundColor: COLORS.goldSoft,
  },
  actionTxt: { fontSize: 13, fontWeight: '700', color: COLORS.gold },
});
