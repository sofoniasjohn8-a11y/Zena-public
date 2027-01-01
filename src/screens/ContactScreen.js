import React from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity, ScrollView, Linking, ImageBackground,
} from 'react-native';import { LinearGradient } from 'expo-linear-gradient';
import { MaterialCommunityIcons, FontAwesome5 } from '@expo/vector-icons';
import AppText from '../components/AppText';
import Glyph from '../components/Glyph';
import { COLORS, MAX_WIDTH, RADIUS, SPACING } from '../constants/theme';

const BG = require('../../assets/back-2.jpg');

const CONTACTS = [
  {
    id:         'phone',
    label:      'ስልክ',
    value:      '0979 649 002',
    color:      '#4CAF50',
    action:     () => Linking.openURL('tel:0979649002'),
    actionLabel:'ደውል',
    iconSet:    'mci',
    icon:       'phone',
  },
  {
    id:         'location',
    label:      'አድራሻ',
    value:      'ደብረ ማርቆስ፣ ጉዱ ካሳ 3ኛ ፎቅ',
    color:      '#E53935',
    action:     () => Linking.openURL('https://maps.google.com/?q=Gudu+Kassa+Shopping+Mall+Debre+Markos+Ethiopia'),
    actionLabel:'ካርታ',
    iconSet:    'mci',
    icon:       'map-marker',
  },
  {
    id:         'telegram',
    label:      'Telegram',
    value:      'ቡድናችን ይቀላቀሉ',
    color:      '#29B6F6',
    action:     () => Linking.openURL('https://t.me/+fiN9c_bB-MA4Njk0'),
    actionLabel:'ይቀላቀሉ',
    iconSet:    'fa5',
    icon:       'telegram-plane',
  },
  {
    id:         'tiktok',
    label:      'TikTok',
    value:      '@zenabegena821',
    color:      '#010101',
    action:     () => Linking.openURL('https://www.tiktok.com/@zenabegena821'),
    actionLabel:'ይጎብኙ',
    iconSet:    'fa5',
    icon:       'tiktok',
    pillColor:  '#F6F0E4',
  },
  {
    id:         'website',
    label:      'ድህረ ገጽ',
    value:      'zenabegena12.netlify.app',
    color:      '#26C6DA',
    action:     () => Linking.openURL('https://zenabegena12.netlify.app/'),
    actionLabel:'ይጎብኙ',
    iconSet:    'mci',
    icon:       'web',
  },
  {
    id:         'youtube',
    label:      'YouTube',
    value:      'ቻናላችን ይጎብኙ',
    color:      '#F44336',
    action:     () => Linking.openURL('https://youtube.com/@zenabegena63?si=bqUURegX9w7kNvR7'),
    actionLabel:'ይጎብኙ',
    iconSet:    'mci',
    icon:       'youtube',
  },
];

export default function ContactScreen({ navigation }) {
  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.column}>
        {/* ── Hero ── */}
        <ImageBackground source={BG} style={styles.hero} resizeMode="cover">
          <LinearGradient
            colors={['rgba(14,12,10,0.35)', 'rgba(14,12,10,0.80)', COLORS.background]}
            locations={[0, 0.6, 1]}
            style={styles.heroGrad}
          >
            <View style={styles.heroBody}>
              <View style={styles.heroIcon}>
                <Glyph size={20} color={COLORS.gold}>✉</Glyph>
              </View>
              <Text style={styles.heroTitle}>ያግኙን</Text>
              <AppText style={styles.heroSub}>ዜና በገና — Contact Us</AppText>
              <View style={styles.heroRule} />
              <AppText style={styles.heroTagline}>ለማንኛውም ጥያቄ እና መረጃ ያናግሩን</AppText>
            </View>
          </LinearGradient>
        </ImageBackground>

        {/* ── Contact rows ── */}
        <View style={styles.list}>
          {CONTACTS.map(c => (
            <TouchableOpacity
              key={c.id}
              style={styles.card}
              onPress={c.action}
              activeOpacity={0.85}
            >
              <View style={[styles.iconWrap, { backgroundColor: c.color }]}>
                {c.iconSet === 'fa5'
                  ? <FontAwesome5 name={c.icon} size={22} color="#fff" />
                  : <MaterialCommunityIcons name={c.icon} size={24} color="#fff" />
                }
              </View>

              <View style={styles.cardBody}>
                <AppText style={styles.cardLabel}>{c.label}</AppText>
                <AppText style={styles.cardValue} numberOfLines={1}>{c.value}</AppText>
              </View>

              <View style={[styles.actionPill, { borderColor: (c.pillColor ?? c.color) + '55', backgroundColor: (c.pillColor ?? c.color) + '14' }]}>
                <AppText style={[styles.actionTxt, { color: c.pillColor ?? c.color }]}>{c.actionLabel}</AppText>
                <Glyph size={11} color={c.pillColor ?? c.color}>→</Glyph>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* ── About Developers card ── */}
        <TouchableOpacity
          style={styles.aboutCard}
          onPress={() => navigation.navigate('AboutDevelopers')}
          activeOpacity={0.85}
        >
          <LinearGradient
            colors={['rgba(228,182,99,0.08)', 'rgba(228,182,99,0.03)']}
            style={StyleSheet.absoluteFill}
          />
          <View style={styles.aboutTop}>
            <View style={[styles.iconWrap, { backgroundColor: COLORS.gold }]}>
              <MaterialCommunityIcons name="account-group" size={24} color="#fff" />
            </View>
            <View style={styles.cardBody}>
              <View style={styles.aboutLabelRow}>
                <AppText style={styles.cardLabel}>About the Developers</AppText>
                <View style={styles.newBadge}>
                  <AppText style={styles.newBadgeTxt}>New</AppText>
                </View>
              </View>
              <AppText style={styles.cardValue}>Meet the team behind this application</AppText>
            </View>
          </View>
          <View style={styles.aboutDivider} />
          <View style={styles.aboutBottom}>
            <AppText style={styles.aboutHint}>Learn about the people who created this app.</AppText>
            <View style={[styles.actionPill, { borderColor: COLORS.borderStrong, backgroundColor: COLORS.goldSoft }]}>
              <AppText style={[styles.actionTxt, { color: COLORS.gold }]}>Explore</AppText>
              <Glyph size={11} color={COLORS.gold}>→</Glyph>
            </View>
          </View>
        </TouchableOpacity>

        {/* ── Note ── */}
        <View style={styles.note}>
          <AppText style={styles.noteEmoji}>💡</AppText>
          <AppText style={styles.noteText}>
            ለተጨማሪ ዝማሬዎች፣ ትምህርቶች እና ዜናዎች ቻናላችንን ይከተሉ።
          </AppText>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  content:   { paddingBottom: SPACING.xxl },
  column:    { width: '100%', maxWidth: MAX_WIDTH, alignSelf: 'center' },

  // Hero
  hero:        { height: 250 },
  heroGrad:    { flex: 1, justifyContent: 'flex-end' },
  heroBody:    { alignItems: 'center', paddingBottom: SPACING.xxl, paddingHorizontal: SPACING.xl },
  heroIcon:    {
    width: 48, height: 48, borderRadius: 24, alignItems: 'center', justifyContent: 'center',
    backgroundColor: COLORS.goldSoft, borderWidth: 1, borderColor: COLORS.borderStrong, marginBottom: SPACING.md,
  },
  heroTitle:   { fontSize: 30, fontWeight: 'bold', color: COLORS.textPrimary, letterSpacing: 1, fontFamily: 'Nyala' },
  heroSub:     { fontSize: 12, color: COLORS.textSecondary, marginTop: 5, letterSpacing: 1 },
  heroRule:    { width: 44, height: 2, backgroundColor: COLORS.gold, marginVertical: SPACING.md, opacity: 0.85 },
  heroTagline: { fontSize: 13, color: COLORS.gold, fontWeight: '600', textAlign: 'center' },

  // Rows
  list:      { paddingHorizontal: SPACING.xl, marginTop: SPACING.xl, gap: SPACING.sm },
  card:      {
    flexDirection: 'row', alignItems: 'center', gap: SPACING.md,
    backgroundColor: COLORS.surface, borderRadius: RADIUS.lg,
    borderWidth: 1, borderColor: COLORS.border, padding: SPACING.md,
  },
  iconWrap:  { width: 46, height: 46, borderRadius: 23, alignItems: 'center', justifyContent: 'center' },
  cardBody:  { flex: 1 },
  cardLabel: { fontSize: 15, fontWeight: '800', color: COLORS.textPrimary, marginBottom: 3 },
  cardValue: { fontSize: 12, color: COLORS.textSecondary },
  actionPill:{
    flexDirection: 'row', alignItems: 'center', gap: 5,
    paddingHorizontal: 10, paddingVertical: 6,
    borderRadius: RADIUS.pill, borderWidth: 1,
  },
  actionTxt: { fontSize: 11, fontWeight: '700' },

  // Note
  note: {
    flexDirection: 'row', alignItems: 'flex-start', gap: SPACING.md,
    marginHorizontal: SPACING.xl, marginTop: SPACING.xl,
    backgroundColor: COLORS.surfaceAlt, borderRadius: RADIUS.lg,
    borderWidth: 1, borderColor: COLORS.border, padding: SPACING.lg,
  },
  noteEmoji: { fontSize: 14, lineHeight: 20 },
  noteText: { flex: 1, fontSize: 13, color: COLORS.textSecondary, lineHeight: 22 },

  // About Developers card
  aboutCard: {
    marginHorizontal: SPACING.xl, marginTop: SPACING.sm,
    backgroundColor: COLORS.surface, borderRadius: RADIUS.xl,
    borderWidth: 1, borderColor: COLORS.borderStrong,
    overflow: 'hidden', padding: SPACING.lg,
  },
  aboutTop:      { flexDirection: 'row', alignItems: 'center', gap: SPACING.md },
  aboutLabelRow: { flexDirection: 'row', alignItems: 'center', gap: SPACING.sm, flexWrap: 'wrap' },
  aboutDivider:  { height: StyleSheet.hairlineWidth, backgroundColor: COLORS.goldLine, marginVertical: SPACING.md },
  aboutBottom:   { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  aboutHint:     { flex: 1, fontSize: 12, color: COLORS.textSecondary, paddingRight: SPACING.md },
  newBadge: {
    paddingHorizontal: 7, paddingVertical: 2,
    borderRadius: RADIUS.pill, backgroundColor: COLORS.gold,
  },
  newBadgeTxt: { fontSize: 9, fontWeight: '900', color: COLORS.background },
});
