import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Modal, ScrollView, ImageBackground } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import AppText from './AppText';
import Glyph from './Glyph';
import { COLORS, RADIUS, SPACING } from '../constants/theme';
import { categoryTint } from '../data/songLibrary';

const BG_IMAGE_SONG = require('../../assets/song-bg2.jpg');

/** Full-screen reader for one song: ቅኝት first, then ግጥም. */
export default function SongDetailModal({ song, onClose }) {
  const insets = useSafeAreaInsets();
  if (!song) return null;

  const tint = categoryTint(song.category);

  return (
    <Modal visible={!!song} animationType="slide" statusBarTranslucent onRequestClose={onClose}>
      <View style={styles.screen}>
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: insets.bottom + SPACING.huge }}>
          <ImageBackground source={BG_IMAGE_SONG} style={styles.banner} resizeMode="cover">
            <LinearGradient
              colors={['rgba(14,12,10,0.55)', 'rgba(14,12,10,0.80)', COLORS.background]}
              locations={[0, 0.6, 1]}
              style={StyleSheet.absoluteFill}
            />

            <TouchableOpacity
              onPress={onClose}
              style={[styles.backBtn, { top: insets.top + SPACING.md }]}
              activeOpacity={0.8}
            >
              <Glyph size={14} color={COLORS.gold}>←</Glyph>
              <AppText style={styles.backTxt}>ተመለስ</AppText>
            </TouchableOpacity>

            <View style={styles.bannerBody}>
              <AppText style={styles.title}>{song.title}</AppText>
              <View style={styles.titleRule} />
              <View style={styles.chipRow}>
                {song.singer ? (
                  <View style={styles.chip}>
                    <Glyph size={11} color={COLORS.textSecondary}>🎤</Glyph>
                    <AppText style={styles.chipTxt}>{song.singer}</AppText>
                  </View>
                ) : null}
                {song.category ? (
                  <View style={[styles.chip, { backgroundColor: tint.bg, borderColor: tint.border }]}>
                    <Glyph size={11} color={tint.text}>♪</Glyph>
                    <AppText style={[styles.chipTxt, { color: tint.text }]}>{song.category}</AppText>
                  </View>
                ) : null}
              </View>
            </View>
          </ImageBackground>

          <View style={styles.body}>
            {song.qegnet ? (
              <View style={styles.block}>
                <AppText style={styles.blockLabel}>ቅኝት</AppText>
                <View style={styles.qegnetBox}>
                  <Text style={styles.qegnetTxt}>{song.qegnet}</Text>
                </View>
              </View>
            ) : null}

            {song.qegnet && song.lyrics ? (
              <View style={styles.ornament}>
                <View style={styles.ornamentLine} />
                <View style={styles.ornamentDiamond} />
                <View style={styles.ornamentLine} />
              </View>
            ) : null}

            {song.lyrics ? (
              <View style={styles.block}>
                <AppText style={styles.blockLabel}>ግጥም</AppText>
                <Text style={styles.lyricsTxt}>{song.lyrics}</Text>
              </View>
            ) : null}
          </View>
        </ScrollView>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  screen:      { flex: 1, backgroundColor: COLORS.background },
  banner:      { height: 300, justifyContent: 'flex-end' },
  backBtn:     {
    position: 'absolute', left: SPACING.xl, zIndex: 2,
    flexDirection: 'row', alignItems: 'center', gap: 6,
    paddingHorizontal: 12, paddingVertical: 7,
    borderRadius: RADIUS.pill, borderWidth: 1, borderColor: COLORS.borderStrong,
    backgroundColor: 'rgba(14,12,10,0.55)',
  },
  backTxt:     { fontSize: 12, fontWeight: '700', color: COLORS.gold },
  bannerBody:  { paddingHorizontal: SPACING.xl, paddingBottom: SPACING.xl },
  title:       { fontSize: 26, fontWeight: 'bold', color: COLORS.textPrimary, textAlign: 'center' },
  titleRule:   { width: 48, height: 2, backgroundColor: COLORS.gold, alignSelf: 'center', marginVertical: SPACING.md, opacity: 0.85 },
  chipRow:     { flexDirection: 'row', flexWrap: 'wrap', gap: SPACING.sm, justifyContent: 'center' },
  chip:        {
    flexDirection: 'row', alignItems: 'center', gap: 6,
    paddingHorizontal: 12, paddingVertical: 5, borderRadius: RADIUS.pill,
    borderWidth: 1, borderColor: COLORS.border, backgroundColor: 'rgba(255,255,255,0.06)',
  },
  chipTxt:     { fontSize: 11, fontWeight: '700', color: COLORS.textSecondary },

  body:        { paddingHorizontal: SPACING.xl, paddingTop: SPACING.lg },
  block:       { marginBottom: SPACING.xxl },
  blockLabel:  {
    fontSize: 12, fontWeight: '800', color: COLORS.gold,
    letterSpacing: 3, textAlign: 'center', marginBottom: SPACING.md,
  },
  ornament:      { flexDirection: 'row', alignItems: 'center', gap: SPACING.sm, marginBottom: SPACING.xxl },
  ornamentLine:  { flex: 1, height: StyleSheet.hairlineWidth, backgroundColor: COLORS.goldLine },
  ornamentDiamond:{ width: 6, height: 6, backgroundColor: COLORS.gold, transform: [{ rotate: '45deg' }], opacity: 0.8 },
  qegnetBox:   {
    backgroundColor: COLORS.surfaceAlt,
    borderRadius: RADIUS.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderLeftWidth: 3,
    borderLeftColor: COLORS.gold,
    padding: SPACING.lg,
  },
  qegnetTxt:   {
    fontFamily: 'Nyala', fontSize: 22, fontWeight: '700', color: COLORS.gold,
    lineHeight: 36, textAlign: 'center',
  },
  lyricsTxt:   {
    fontFamily: 'Nyala', fontSize: 17, lineHeight: 36,
    color: COLORS.textPrimary, textAlign: 'center',
  },
});
