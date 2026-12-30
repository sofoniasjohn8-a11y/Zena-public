import React from 'react';
import { View, StyleSheet, TouchableOpacity, Modal, ScrollView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import AppText from './AppText';
import Glyph from './Glyph';
import { COLORS, GRADIENTS, RADIUS, SPACING } from '../constants/theme';
import { LEVELS, countByLevel } from '../data/songLibrary';

const CATS = ['ሰላምታ', 'ትዝታ', 'ቸርነት', 'በተማሪዎች የሚሰራ'];

function LevelCard({ level, index, count, gradient, onPress }) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.88}>
      <LinearGradient colors={gradient} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.cardGrad}>
        <View style={styles.cardTop}>
          <View style={styles.cardNumber}>
            <AppText style={styles.cardNumberTxt}>{index}</AppText>
          </View>
          <View style={styles.cardText}>
            <AppText style={styles.cardTitle}>{level}</AppText>
            <AppText style={styles.cardSub}>{count} ዝማሬ</AppText>
          </View>
          <View style={styles.cardArrow}>
            <Glyph size={15} color={COLORS.background}>→</Glyph>
          </View>
        </View>
        <View style={styles.pillRow}>
          {CATS.map(cat => (
            <View key={cat} style={styles.pill}>
              <AppText style={styles.pillTxt}>{cat}</AppText>
            </View>
          ))}
        </View>
      </LinearGradient>
    </TouchableOpacity>
  );
}

/** Level chooser shown before the song library opens. */
export default function LevelPickerModal({ visible, onSelect, onDismiss }) {
  const insets = useSafeAreaInsets();

  return (
    <Modal visible={visible} transparent animationType="slide" statusBarTranslucent onRequestClose={onDismiss}>
      <View style={styles.screen}>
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
              gradient={GRADIENTS.beginner}
              onPress={() => onSelect(LEVELS.BEGINNER)}
            />
            <LevelCard
              level={LEVELS.ADVANCED}
              index={2}
              count={countByLevel(LEVELS.ADVANCED)}
              gradient={GRADIENTS.advanced}
              onPress={() => onSelect(LEVELS.ADVANCED)}
            />
          </View>

          <TouchableOpacity style={styles.cancelBtn} onPress={onDismiss} activeOpacity={0.8}>
            <Glyph size={14} color={COLORS.textSecondary}>←</Glyph>
            <AppText style={styles.cancelTxt}>ተመለስ</AppText>
          </TouchableOpacity>
        </ScrollView>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  screen:      { flex: 1, backgroundColor: COLORS.background, paddingHorizontal: SPACING.xl },
  ornament:    { flexDirection: 'row', alignItems: 'center', gap: SPACING.md, marginBottom: SPACING.lg },
  ornamentLine:{ flex: 1, height: StyleSheet.hairlineWidth, backgroundColor: COLORS.goldLine },
  title:       { fontSize: 27, fontWeight: 'bold', color: COLORS.textPrimary, textAlign: 'center' },
  titleSub:    { fontSize: 11, color: COLORS.textMuted, textAlign: 'center', letterSpacing: 4, marginTop: 6 },
  prompt:      { fontSize: 14, color: COLORS.textSecondary, textAlign: 'center', marginTop: SPACING.lg, marginBottom: SPACING.xl },

  cards:       { gap: SPACING.lg },
  card:        { borderRadius: RADIUS.xl, overflow: 'hidden', borderWidth: 1, borderColor: COLORS.border },
  cardGrad:    { padding: SPACING.lg },
  cardTop:     { flexDirection: 'row', alignItems: 'center', gap: SPACING.md },
  cardNumber:  {
    width: 48, height: 48, borderRadius: 24, alignItems: 'center', justifyContent: 'center',
    backgroundColor: 'rgba(255,255,255,0.14)', borderWidth: 1, borderColor: 'rgba(255,255,255,0.22)',
  },
  cardNumberTxt:{ fontSize: 20, fontWeight: '900', color: COLORS.textPrimary },
  cardText:    { flex: 1 },
  cardTitle:   { fontSize: 21, fontWeight: 'bold', color: COLORS.textPrimary },
  cardSub:     { fontSize: 12, color: 'rgba(246,240,228,0.66)', marginTop: 3 },
  cardArrow:   {
    width: 32, height: 32, borderRadius: 16, alignItems: 'center', justifyContent: 'center',
    backgroundColor: COLORS.gold,
  },
  pillRow:     { flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginTop: SPACING.md },
  pill:        { paddingHorizontal: 10, paddingVertical: 4, borderRadius: RADIUS.pill, backgroundColor: 'rgba(255,255,255,0.14)' },
  pillTxt:     { fontSize: 11, color: COLORS.textPrimary, fontWeight: '600' },

  cancelBtn:   { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: SPACING.sm, marginTop: SPACING.xxl, paddingVertical: SPACING.md },
  cancelTxt:   { fontSize: 14, color: COLORS.textSecondary, fontWeight: '600' },
});
