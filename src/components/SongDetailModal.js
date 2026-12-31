import React, { useEffect, useRef, useState, useCallback } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity, Modal,
  ImageBackground, Animated, ScrollView, useWindowDimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import AppText from './AppText';
import Glyph from './Glyph';
import { COLORS, RADIUS, SPACING } from '../constants/theme';
import { categoryTint } from '../data/songLibrary';

const BG_IMAGE_SONG = require('../../assets/song-bg2.jpg');

/**
 * Full-screen reader for one song.
 *
 * Layout:
 *  ┌─────────────────────────────────┐  ← screen top
 *  │  [fixed] ← ተመለስ               │  always visible, zIndex above all
 *  │  ─────────────────────────────  │
 *  │  ImageBackground (banner)       │  scrolls upward with outer scroll
 *  │    title / chips                │
 *  ├─────────────────────────────────┤  ← bannerH px from top
 *  │  Lyrics ScrollView              │  height = screenH - bannerH
 *  │    ቅኝት                         │  scrolls independently, never cropped
 *  │    ───◆───                      │
 *  │    ግጥም                         │
 *  └─────────────────────────────────┘  ← screen bottom
 *
 * The outer scroll is locked to exactly [0 … bannerH].
 * Once the banner is fully scrolled away the outer scroll disables itself
 * and the lyrics ScrollView takes over all touch gestures.
 */
export default function SongDetailModal({ song, onClose }) {
  const insets        = useSafeAreaInsets();
  const { height: screenH } = useWindowDimensions();
  const outerRef      = useRef(null);
  const scrollYRaw    = useRef(new Animated.Value(0)).current;

  // Measured pixel height of the banner image block.
  const [bannerH, setBannerH]     = useState(0);
  // True once the outer scroll has pushed the banner fully off screen.
  const [bannerGone, setBannerGone] = useState(false);

  const onBannerLayout = useCallback(e => {
    setBannerH(e.nativeEvent.layout.height);
  }, []);

  // Track outer scroll: lock it once banner is consumed.
  const onOuterScroll = useCallback(e => {
    const y = e.nativeEvent.contentOffset.y;
    if (bannerH > 0 && y >= bannerH) {
      if (!bannerGone) {
        setBannerGone(true);
        outerRef.current?.scrollTo({ y: bannerH, animated: false });
      }
    } else if (bannerGone && y < bannerH) {
      setBannerGone(false);
    }
  }, [bannerH, bannerGone]);

  // Fade the banner out over its last 80 px before it disappears.
  const bannerFade = bannerH > 0
    ? scrollYRaw.interpolate({
        inputRange:  [bannerH - 80, bannerH],
        outputRange: [1, 0],
        extrapolate: 'clamp',
      })
    : new Animated.Value(1);

  // Reset state when a different song is opened.
  useEffect(() => {
    scrollYRaw.setValue(0);
    setBannerGone(false);
    outerRef.current?.scrollTo({ y: 0, animated: false });
  }, [song?.id]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!song) return null;

  const tint = categoryTint(song.category);

  // The lyrics pane height = full screen minus however much of the banner
  // is still visible.  When bannerGone it equals the full screen height,
  // so the lyrics fill everything below the fixed back button.
  const lyricsPaneH = bannerH > 0 ? screenH - bannerH : screenH;

  return (
    <Modal visible={!!song} animationType="slide" statusBarTranslucent onRequestClose={onClose}>
      <View style={styles.screen}>

        {/* ── Fixed back button ─────────────────────────────────────── */}
        <TouchableOpacity
          onPress={onClose}
          style={[styles.backBtn, { top: insets.top + SPACING.md }]}
          activeOpacity={0.8}
        >
          <Glyph size={14} color={COLORS.gold}>←</Glyph>
          <AppText style={styles.backTxt}>ተመለስ</AppText>
        </TouchableOpacity>

        {/* ── Outer scroll — only consumes the banner ───────────────── */}
        <Animated.ScrollView
          ref={outerRef}
          style={styles.outer}
          scrollEnabled={!bannerGone}
          bounces={false}
          overScrollMode="never"
          showsVerticalScrollIndicator={false}
          scrollEventThrottle={16}
          onScroll={Animated.event(
            [{ nativeEvent: { contentOffset: { y: scrollYRaw } } }],
            { useNativeDriver: false, listener: onOuterScroll },
          )}
        >
          {/* ── Banner ─────────────────────────────────────────────── */}
          <Animated.View onLayout={onBannerLayout} style={{ opacity: bannerFade }}>
            <ImageBackground source={BG_IMAGE_SONG} style={styles.banner} resizeMode="cover">
              <LinearGradient
                colors={['rgba(14,12,10,0.45)', 'rgba(14,12,10,0.82)', COLORS.background]}
                locations={[0, 0.55, 1]}
                style={StyleSheet.absoluteFill}
              />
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
          </Animated.View>

          {/* ── Lyrics pane — exact pixel height so nothing is cropped ── */}
          <View style={{ height: lyricsPaneH, backgroundColor: COLORS.background }}>
            <ScrollView
              style={styles.lyricsScroll}
              showsVerticalScrollIndicator={false}
              contentContainerStyle={[
                styles.lyricsContent,
                { paddingBottom: insets.bottom + SPACING.huge },
              ]}
            >
              {song.qegnet ? (
                <View style={styles.block}>
                  <AppText style={styles.blockLabel}>ቅኝት</AppText>
                  <View style={styles.qegnetBox}>
                    <Text style={styles.qegnetTxt}>{song.qegnet}</Text>
                  </View>
                </View>
              ) : null}

              {song.number ? (
                <>
                  <View style={styles.ornament}>
                    <View style={styles.ornamentLine} />
                    <View style={styles.ornamentDiamond} />
                    <View style={styles.ornamentLine} />
                  </View>
                  <View style={styles.block}>
                    <AppText style={styles.blockLabel}>ቁጥር</AppText>
                    <View style={styles.numberBox}>
                      <Text style={styles.numberTxt}>{song.number}</Text>
                    </View>
                  </View>
                </>
              ) : null}

              {(song.qegnet || song.number) && song.lyrics ? (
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
            </ScrollView>
          </View>
        </Animated.ScrollView>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: COLORS.background },

  backBtn: {
    position: 'absolute', left: SPACING.xl, zIndex: 10, elevation: 10,
    flexDirection: 'row', alignItems: 'center', gap: 6,
    paddingHorizontal: 12, paddingVertical: 7,
    borderRadius: RADIUS.pill, borderWidth: 1, borderColor: COLORS.borderStrong,
    backgroundColor: 'rgba(14,12,10,0.65)',
  },
  backTxt: { fontSize: 12, fontWeight: '700', color: COLORS.gold },

  outer: { flex: 1 },

  banner:     { minHeight: 250, justifyContent: 'flex-end' },
  bannerBody: { paddingHorizontal: SPACING.xl, paddingBottom: SPACING.xl },
  title: {
    fontSize: 26, fontWeight: 'bold',
    color: COLORS.textPrimary, textAlign: 'center',
  },
  titleRule: {
    width: 48, height: 2, backgroundColor: COLORS.gold,
    alignSelf: 'center', marginVertical: SPACING.md, opacity: 0.85,
  },
  chipRow: { flexDirection: 'row', flexWrap: 'wrap', gap: SPACING.sm, justifyContent: 'center' },
  chip: {
    flexDirection: 'row', alignItems: 'center', gap: 6,
    paddingHorizontal: 12, paddingVertical: 5, borderRadius: RADIUS.pill,
    borderWidth: 1, borderColor: COLORS.border, backgroundColor: 'rgba(255,255,255,0.06)',
  },
  chipTxt: { fontSize: 11, fontWeight: '700', color: COLORS.textSecondary },

  lyricsScroll:   { flex: 1 },
  lyricsContent:  { paddingHorizontal: SPACING.xl, paddingTop: SPACING.lg },

  block:      { marginBottom: SPACING.xxl },
  blockLabel: {
    fontSize: 12, fontWeight: '800', color: COLORS.gold,
    letterSpacing: 3, textAlign: 'center', marginBottom: SPACING.md,
  },
  ornament:        { flexDirection: 'row', alignItems: 'center', gap: SPACING.sm, marginBottom: SPACING.xxl },
  ornamentLine:    { flex: 1, height: StyleSheet.hairlineWidth, backgroundColor: COLORS.goldLine },
  ornamentDiamond: {
    width: 6, height: 6, backgroundColor: COLORS.gold,
    transform: [{ rotate: '45deg' }], opacity: 0.8,
  },
  qegnetBox: {
    backgroundColor: COLORS.surfaceAlt,
    borderRadius: RADIUS.lg,
    borderWidth: 1, borderColor: COLORS.border,
    borderLeftWidth: 3, borderLeftColor: COLORS.gold,
    padding: SPACING.lg,
  },
  qegnetTxt: {
    fontFamily: 'Nyala', fontSize: 22, fontWeight: '700',
    color: COLORS.gold, lineHeight: 36, textAlign: 'center',
  },
  numberBox: {
    backgroundColor: COLORS.surfaceAlt,
    borderRadius: RADIUS.lg,
    borderWidth: 1, borderColor: COLORS.border,
    borderLeftWidth: 3, borderLeftColor: COLORS.goldDeep,
    padding: SPACING.lg,
  },
  numberTxt: {
    fontFamily: 'Nyala', fontSize: 18, fontWeight: '700',
    color: COLORS.textSecondary, lineHeight: 32,
    textAlign: 'center', letterSpacing: 1,
  },
  lyricsTxt: {
    fontFamily: 'Nyala', fontSize: 17, lineHeight: 36,
    color: COLORS.textPrimary, textAlign: 'center',
  },
});
