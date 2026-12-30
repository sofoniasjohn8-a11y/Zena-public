import React from 'react';
import { View, StyleSheet, TouchableOpacity, Modal, ScrollView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import AppText from './AppText';
import Glyph from './Glyph';
import { COLORS, RADIUS, SPACING } from '../constants/theme';
import { LEVELS, countByLevel } from '../data/songLibrary';

const CATS = ['ሰላምታ', 'ትዝታ', 'ቸርነት', 'በተማሪዎች የሚሰራ'];

function LevelCard({ level, index, count, accent, onPress }) {
  return (
    <TouchableOpacity
      style={[styles.card, { borderColor: `${accent}55` }]}
      onPress={onPress}
      activeOpacity={0.88}
    >
      <LinearGradient
        colors={[`${accent}1F`, 'rgba(0,0,0,0)']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={StyleSheet.absoluteFill}
      />

      <View style={styles.cardTop}>
        <View style={[styles.medallion, { borderColor: `${accent}88` }]}>
          <AppText style={[styles.medallionTxt, { color: accent }]}>{index}</AppText>
        </View>
        <View style={styles.cardText}>
          <AppText style={styles.cardTitle}>{level}</AppText>
          <AppText style={styles.cardSub}>{count} ዝማሬ</AppText>
        </View>
        <View style={[styles.cardArrow, { backgroundColor: accent }]}>
          <Glyph size={15} color={COLORS.background}>→</Glyph>
        </View>
      </View>

      <View style={styles.cardRule} />

      <View style={styles.pillRow}>
        {CATS.map(cat => (
          <View key={cat} style={styles.pill}>
            <AppText style={styles.pillTxt}>{cat}</AppText>
          </View>
        ))}
      </View>
    </TouchableOpacity>
  );
}

/** Level chooser shown before the song library opens. */
export default function LevelPickerModal({ visible, onSelect, onDismiss }) {
  const insets = useSafeAreaInsets();

  return (
    <Modal visible={visible} transparent animationType="slide" statusBarTranslucent onRequestClose={onDismiss}>
      <LinearGradient colors={['#1A1510', COLORS.background]} style={styles.screen}>
        <ScrollView
          contentContainerStyle={{ paddingTop: insets.top + SPACING.huge, paddingBottom: insets.bottom + SPACING.xl }}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.ornament}>
            <View style={styles.ornamentLine} />
            <Glyph size={22} color={COLORS.gold}>♪</Glyph>
            <View style={styles.ornamentLine} />
          </View>

          <AppText style={styles.title}>የዝማሬ ቤተ-መጻሕፍት</AppText>
          <AppText style={styles.titleSub}>SONG LIBRARY</AppText>
          <AppText style={styles.prompt}>የሚፈልጉትን ደረጃ ይምረጡ</AppText>

          <View style={styles.cards}>
            <LevelCard
              level={LEVELS.BEGINNER}
              index={1}
              count={countByLevel(LEVELS.BEGINNER)}
              accent={COLORS.gold}
              onPress={() => onSelect(LEVELS.BEGINNER)}
            />
            <LevelCard
              level={LEVELS.ADVANCED}
              index={2}
              count={countByLevel(LEVELS.ADVANCED)}
              accent={COLORS.advanced}
              onPress={() => onSelect(LEVELS.ADVANCED)}
            />
          </View>

          <TouchableOpacity style={styles.cancelBtn} onPress={onDismiss} activeOpacity={0.8}>
            <Glyph size={14} color={COLORS.textSecondary}>←</Glyph>
            <AppText style={styles.cancelTxt}>ተመለስ</AppText>
          </TouchableOpacity>
        </ScrollView>
      </LinearGradient>
    </Modal>
  );
}

const styles = StyleSheet.create({
  screen:      { flex: 1, paddingHorizontal: SPACING.xl },
  ornament:    { flexDirection: 'row', alignItems: 'center', gap: SPACING.md, marginBottom: SPACING.lg },
  ornamentLine:{ flex: 1, height: StyleSheet.hairlineWidth, backgroundColor: COLORS.goldLine },
  title:       { fontSize: 27, fontWeight: 'bold', color: COLORS.textPrimary, textAlign: 'center' },
  titleSub:    { fontSize: 11, color: COLORS.textMuted, textAlign: 'center', letterSpacing: 4, marginTop: 6 },
  prompt:      { fontSize: 14, color: COLORS.textSecondary, textAlign: 'center', marginTop: SPACING.lg, marginBottom: SPACING.xl },

  cards:       { gap: SPACING.lg },
  card:        {
    borderRadius: RADIUS.xl, overflow: 'hidden', borderWidth: 1,
    backgroundColor: COLORS.surface, padding: SPACING.lg,
  },
  cardTop:     { flexDirection: 'row', alignItems: 'center', gap: SPACING.md },
  medallion:   {
    width: 46, height: 46, borderRadius: 23, alignItems: 'center', justifyContent: 'center',
    backgroundColor: COLORS.goldSoft, borderWidth: 1,
  },
  medallionTxt:{ fontSize: 19, fontWeight: '900' },
  cardText:    { flex: 1 },
  cardTitle:   { fontSize: 21, fontWeight: 'bold', color: COLORS.textPrimary },
  cardSub:     { fontSize: 12, color: COLORS.textSecondary, marginTop: 3, letterSpacing: 0.3 },
  cardArrow:   {
    width: 32, height: 32, borderRadius: 16, alignItems: 'center', justifyContent: 'center',
  },
  cardRule:    { height: StyleSheet.hairlineWidth, backgroundColor: COLORS.goldLine, marginVertical: SPACING.md },

  pillRow:     { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  pill:        {
    paddingHorizontal: 10, paddingVertical: 4, borderRadius: RADIUS.pill,
    borderWidth: 1, borderColor: COLORS.border, backgroundColor: COLORS.surfaceAlt,
  },
  pillTxt:     { fontSize: 11, color: COLORS.textSecondary, fontWeight: '600' },

  cancelBtn:   { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: SPACING.sm, marginTop: SPACING.xxl, paddingVertical: SPACING.md },
  cancelTxt:   { fontSize: 14, color: COLORS.textSecondary, fontWeight: '600' },
});
