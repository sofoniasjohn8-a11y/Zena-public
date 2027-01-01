import React from 'react';
import {
  View, Text, StyleSheet, ScrollView, Image,
  TouchableOpacity, Linking,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import AppText from '../components/AppText';
import { COLORS, RADIUS, SPACING, SHADOW } from '../constants/theme';

// ── Developer photos ───────────────────────────────────────────────────────────
const PHOTO_1     = require('../../assets/dev1.jpg');  // Yohannes Lakachew
const PHOTO_2     = require('../../assets/dev2.jpg');  // Biniam Birhanu
const PHOTO_3     = require('../../assets/dev3.jpg');  // Abayneh Desalegn

const DEVELOPERS = [
  {
    name:  'Yohannes Lakachew',
    bio:   'Passionate developer focused on building innovative and user-friendly applications.',
    photo: PHOTO_1,
    phone: 'tel:0923871527',
    email: 'mailto:yohajohn556@gmail.com',
  },
  {
    name:  'Biniam Birhanu',
    bio:   'Creative developer with a love for modern mobile technologies.',
    photo: PHOTO_2,
    phone: 'tel:0923021344',
    email: 'mailto:biniambirihanu87@gmail.com',
  },
  {
    name:  'Abayneh Desalegn',
    bio:   'Dedicated developer building clean and efficient user interfaces.',
    photo: PHOTO_3,
    phone: 'tel:0927362556',
    email: 'mailto:Abaydesalagn2112@gmail.com',
  },
];

export default function AboutDevelopersScreen({ navigation }) {
  const insets = useSafeAreaInsets();

  return (
    <View style={styles.screen}>
      {/* Fixed back button */}
      <TouchableOpacity
        onPress={() => navigation.goBack()}
        style={[styles.backBtn, { top: insets.top + SPACING.md }]}
        activeOpacity={0.8}
      >
        <MaterialCommunityIcons name="chevron-left" size={22} color={COLORS.gold} />
      </TouchableOpacity>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: insets.bottom + SPACING.huge }}
      >
        {/* ── Hero banner ── */}
        <LinearGradient
          colors={['#1A1208', '#0E0C0A']}
          style={[styles.hero, { paddingTop: insets.top + SPACING.huge }]}
        >
          <View style={styles.heroBadge}>
            <MaterialCommunityIcons name="code-tags" size={18} color={COLORS.gold} />
          </View>
          <Text style={styles.heroTitle}>About Developers</Text>
          <AppText style={styles.heroSub}>Meet the team behind this application</AppText>
          <View style={styles.heroRule} />
        </LinearGradient>

        <View style={styles.column}>
          {DEVELOPERS.map((dev, i) => (
            <View key={i} style={styles.devCard}>
              <View style={styles.devTop}>
                <Image source={dev.photo} style={styles.devPhoto} />
                <View style={styles.devInfo}>
                  <AppText style={styles.devName}>{dev.name}</AppText>
                  <AppText style={styles.devBio}>{dev.bio}</AppText>
                </View>
              </View>
              <View style={styles.devDivider} />
              <View style={styles.socialRow}>
                <TouchableOpacity onPress={() => Linking.openURL(dev.phone)} style={styles.socialBtn}>
                  <MaterialCommunityIcons name="phone" size={18} color={COLORS.textSecondary} />
                </TouchableOpacity>
                <TouchableOpacity onPress={() => Linking.openURL(dev.email)} style={styles.socialBtn}>
                  <MaterialCommunityIcons name="email-outline" size={20} color={COLORS.textSecondary} />
                </TouchableOpacity>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: COLORS.background },

  backBtn: {
    position: 'absolute', left: SPACING.xl, zIndex: 10, elevation: 10,
    width: 38, height: 38, borderRadius: 19,
    alignItems: 'center', justifyContent: 'center',
    backgroundColor: 'rgba(14,12,10,0.7)',
    borderWidth: 1, borderColor: COLORS.borderStrong,
  },

  hero: {
    alignItems: 'center',
    paddingHorizontal: SPACING.xl,
    paddingBottom: SPACING.xxl,
  },
  heroBadge: {
    width: 44, height: 44, borderRadius: 22,
    alignItems: 'center', justifyContent: 'center',
    backgroundColor: COLORS.goldSoft,
    borderWidth: 1, borderColor: COLORS.borderStrong,
    marginBottom: SPACING.md,
  },
  heroTitle: {
    fontSize: 26, fontWeight: 'bold',
    color: COLORS.gold, letterSpacing: 0.5,
    fontFamily: 'Nyala',
  },
  heroSub:  { fontSize: 13, color: COLORS.textSecondary, marginTop: 4 },
  heroRule: { width: 44, height: 2, backgroundColor: COLORS.gold, marginTop: SPACING.lg, opacity: 0.85 },

  column: { paddingHorizontal: SPACING.xl, paddingTop: SPACING.xl, gap: SPACING.lg },

  devCard: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.xl,
    borderWidth: 1, borderColor: COLORS.border,
    padding: SPACING.lg,
    ...SHADOW.soft,
  },
  devTop:   { flexDirection: 'row', gap: SPACING.md, alignItems: 'flex-start' },
  devPhoto: {
    width: 72, height: 72, borderRadius: 36,
    borderWidth: 2, borderColor: COLORS.gold,
    backgroundColor: COLORS.surfaceAlt,
  },
  devInfo:  { flex: 1 },
  devName:  { fontSize: 17, fontWeight: '800', color: COLORS.textPrimary, marginBottom: 5 },
  devBio:   { fontSize: 12, color: COLORS.textSecondary, lineHeight: 18 },
  devDivider: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: COLORS.border,
    marginVertical: SPACING.md,
  },
  socialRow: { flexDirection: 'row', gap: SPACING.sm },
  socialBtn: {
    width: 36, height: 36, borderRadius: 18,
    alignItems: 'center', justifyContent: 'center',
    backgroundColor: COLORS.surfaceAlt,
    borderWidth: 1, borderColor: COLORS.border,
  },
});
