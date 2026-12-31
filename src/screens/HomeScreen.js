import React from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity, ScrollView, Image, StatusBar,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import AppText from '../components/AppText';
import Glyph from '../components/Glyph';
import SectionHeader from '../components/SectionHeader';
import StatsBar from '../components/StatsBar';
import InstrumentCard from '../components/InstrumentCard';
import { COLORS, GRADIENTS, MAX_WIDTH, RADIUS, SPACING } from '../constants/theme';
import { ALL_SONGS, LEVELS, countByLevel } from '../data/songLibrary';

// ─── Images ────────────────────────────────────────────────────────────────────
const STAFF_IMAGE = require('../../assets/memhrzena.jpg');

const INSTRUMENT_IMAGES = {
  'በገና':  require('../../assets/begena.jpg'),
  'ክራር':  require('../../assets/kirar.jpg'),
  'ዋሽንት': require('../../assets/washnt.jpg'),
  'መሰንቆ': require('../../assets/mesenko.jpg'),
};

const INSTRUMENTS = [
  { name: 'በገና',  desc: 'ጥንታዊ መንፈሳዊ ዜማ' },
  { name: 'ክራር',  desc: 'ሕዝባዊ ባህላዊ ዜማ' },
  { name: 'ዋሽንት', desc: 'ንፋሳዊ ዜማ መሳሪያ' },
  { name: 'መሰንቆ', desc: 'ቀስቃሽ ባህላዊ ዜማ' },
];

const FACTS = [
  { icon: '📍', text: 'ደብረ ማርቆስ፣ ጉዱ ካሳ 3ኛ ፎቅ' },
  { icon: '🎓', text: 'ብቁ መምህራን · ተቀባይነት ያለው ሰርተፊኬት' },
  { icon: '🛒', text: 'በቤተሰብ ዋጋ መሳሪያዎች እና ቦርሳ ሽያጭ' },
  { icon: '💻', text: 'Online ስልጠና ይገኛል' },
];

const TOTAL_SONGS    = ALL_SONGS.length;
const BEGINNER_COUNT = countByLevel(LEVELS.BEGINNER);
const ADVANCE_COUNT  = countByLevel(LEVELS.ADVANCED);

export default function HomeScreen({ navigation }) {
  const openSongs = () => navigation.navigate('SongsTab');

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <StatusBar backgroundColor={COLORS.background} barStyle="light-content" />

      <View style={styles.column}>
        {/* ══ HERO ══ */}
        <View style={styles.hero}>
          <Image source={STAFF_IMAGE} style={StyleSheet.absoluteFill} resizeMode="cover" />
          <LinearGradient
            colors={GRADIENTS.heroScrim}
            locations={[0, 0.58, 1]}
            style={StyleSheet.absoluteFill}
          />
          <View style={styles.heroBody}>
            <AppText style={styles.heroEyebrow}>መንፈሳዊ የዜማ ማሰልጠኛ ተቋም</AppText>
            <Text style={styles.heroTitle}>ዜና በገና</Text>
            <View style={styles.heroRule}>
              <View style={styles.heroRuleLine} />
              <View style={styles.heroRuleDot} />
              <View style={styles.heroRuleLine} />
            </View>
            <AppText style={styles.heroSub}>
              ዮዳሄ መንፈሳዊ የዜማ መሣሪያዎች ማሰልጠኛ እና መሸጫ
            </AppText>
          </View>
        </View>

        {/* ══ STATS ══ */}
        <StatsBar
          style={styles.stats}
          items={[
            { label: 'ዝማሬዎች',    value: TOTAL_SONGS },
            { label: '8+ ዓመታት',   value: '8+' },
            { label: 'ለጀማሪ',      value: BEGINNER_COUNT, color: COLORS.beginner },
            { label: 'ለአድቫንስ',   value: ADVANCE_COUNT,  color: COLORS.advanced },
          ]}
        />

        {/* ══ ABOUT ══ */}
        <View style={styles.about}>
          <AppText style={styles.eyebrow}>ስለ እኛ</AppText>
          <AppText style={styles.aboutTitle}>
            ዮዳሄ መንፈሳዊ የዜማ መሣሪያዎች ማሰልጠኛ እና መሸጫ
          </AppText>
          <AppText style={styles.aboutSub}>(ዜና በገና)</AppText>

          <View style={styles.divider} />

          <AppText style={styles.aboutBody}>
            ባለፉት 8 ዓመታት በርካታ ተማሪዎችን በክብር አሰልጥነን አስመርቀናል። የዘመናት ታሪክና መንፈሳዊ እሴት ያላቸውን የዜማ መሣሪያዎች በጥራት፣ በጽናት እና በጥበብ ማስተማር የዘወተር ተግባራችን ነው።
          </AppText>

          <View style={[styles.divider, { marginTop: SPACING.lg }]} />

          {FACTS.map(fact => (
            <View key={fact.text} style={styles.fact}>
              <View style={styles.factIcon}>
                <AppText style={styles.factEmoji}>{fact.icon}</AppText>
              </View>
              <AppText style={styles.factTxt}>{fact.text}</AppText>
            </View>
          ))}
        </View>

        {/* ══ INSTRUMENTS ══ */}
        <View style={styles.section}>
          <SectionHeader
            eyebrow="ስልጠናዎች"
            title="የ4ቱ የዜማ ስልጠናዎች"
            action={{ label: 'ዝማሬዎች ›', onPress: openSongs }}
          />
          <View style={styles.grid}>
            {INSTRUMENTS.map(item => (
              <InstrumentCard
                key={item.name}
                name={item.name}
                desc={item.desc}
                image={INSTRUMENT_IMAGES[item.name]}
                onPress={openSongs}
              />
            ))}
          </View>
        </View>

        {/* ══ CTA ══ */}
        <TouchableOpacity style={styles.cta} onPress={openSongs} activeOpacity={0.85}>
          <LinearGradient
            colors={GRADIENTS.gold}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.ctaGrad}
          >
            <Glyph size={15} color={COLORS.background}>♪</Glyph>
            <AppText style={styles.ctaTxt}>ዝማሬዎችን ይመልከቱ</AppText>
            <Glyph size={15} color={COLORS.background}>→</Glyph>
          </LinearGradient>
        </TouchableOpacity>

        <View style={styles.footer}>
          <View style={styles.footerLine} />
          <AppText style={styles.footerTxt}>ዜና በገና</AppText>
          <View style={styles.footerLine} />
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  content:   { paddingBottom: SPACING.xl },
  column:    { width: '100%', maxWidth: MAX_WIDTH, alignSelf: 'center' },

  // Hero
  hero:          { height: 380, justifyContent: 'flex-end', backgroundColor: COLORS.surface },
  heroBody:      { paddingHorizontal: SPACING.xl, paddingBottom: SPACING.huge },
  heroEyebrow:   {
    fontSize: 11, fontWeight: '700', color: COLORS.gold,
    letterSpacing: 1.5, marginBottom: SPACING.sm,
  },
  heroTitle:     {
    fontSize: 40, fontWeight: '900', color: COLORS.textPrimary,
    letterSpacing: 2, fontFamily: 'Nyala',
  },
  heroRule:      { flexDirection: 'row', alignItems: 'center', gap: SPACING.sm, marginVertical: SPACING.md, maxWidth: 190 },
  heroRuleLine:  { flex: 1, height: StyleSheet.hairlineWidth, backgroundColor: COLORS.gold, opacity: 0.6 },
  heroRuleDot:   { width: 5, height: 5, backgroundColor: COLORS.gold, transform: [{ rotate: '45deg' }] },
  heroSub:       { fontSize: 13, color: COLORS.textSecondary, lineHeight: 22 },

  // Stats
  stats: { marginTop: -SPACING.xxl },

  // About
  about:      {
    marginHorizontal: SPACING.xl,
    marginTop: SPACING.xxl,
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.xl,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: SPACING.lg,
  },
  eyebrow:    {
    fontSize: 11, fontWeight: '700', color: COLORS.goldDeep,
    letterSpacing: 1.2, marginBottom: SPACING.sm,
  },
  aboutTitle: { fontSize: 19, fontWeight: 'bold', color: COLORS.textPrimary, lineHeight: 30 },
  aboutSub:   { fontSize: 14, fontWeight: '700', color: COLORS.gold, marginTop: 4 },
  divider:    { height: StyleSheet.hairlineWidth, backgroundColor: COLORS.goldLine, marginVertical: SPACING.md },
  aboutBody:  { fontSize: 15, color: COLORS.textSecondary, lineHeight: 30 },
  fact:       { flexDirection: 'row', alignItems: 'center', gap: SPACING.md, marginTop: SPACING.sm },
  factIcon:   {
    width: 26, height: 26, borderRadius: 13, alignItems: 'center', justifyContent: 'center',
    backgroundColor: COLORS.goldSoft, borderWidth: 1, borderColor: COLORS.border,
  },
  factEmoji:  { fontSize: 12, lineHeight: 16 },
  factTxt:    { flex: 1, fontSize: 14, color: COLORS.textSecondary },

  // Instruments
  section: { marginTop: SPACING.xxl, paddingHorizontal: SPACING.xl },
  grid:    { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', rowGap: SPACING.md, marginTop: SPACING.lg },

  // CTA
  cta:     { marginHorizontal: SPACING.xl, marginTop: SPACING.xxl, borderRadius: RADIUS.pill, overflow: 'hidden' },
  ctaGrad: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: SPACING.sm, paddingVertical: SPACING.lg },
  ctaTxt:  { fontSize: 15, fontWeight: '800', color: COLORS.background, letterSpacing: 0.4 },

  // Footer
  footer:     { flexDirection: 'row', alignItems: 'center', gap: SPACING.md, marginHorizontal: SPACING.xl, marginTop: SPACING.xxl },
  footerLine: { flex: 1, height: StyleSheet.hairlineWidth, backgroundColor: COLORS.goldLine },
  footerTxt:  { fontSize: 11, color: COLORS.textMuted, letterSpacing: 3, fontWeight: '700' },
});
