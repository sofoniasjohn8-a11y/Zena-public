import React from 'react';
import { View, Image, StyleSheet } from 'react-native';
import AppText from './AppText';
import { COLORS, RADIUS, SPACING } from '../constants/theme';

/**
 * Instrument tile — image on top with an arched top border radius,
 * name and description sitting below the image on a plain background.
 */
export default function InstrumentCard({ name, desc, image, bgColor }) {
  return (
    <View style={styles.card}>
      <View style={[styles.imageWrap, bgColor ? { backgroundColor: bgColor } : null]}>
        <Image source={image} style={styles.image} resizeMode="contain" />
      </View>
      <View style={styles.info}>
        <AppText style={styles.name}>{name}</AppText>
        <AppText style={styles.desc} numberOfLines={1}>{desc}</AppText>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '48%',
  },
  imageWrap: {
    width: '100%',
    height: 170,
    borderRadius: RADIUS.lg,
    // arched top: large radius on top corners, square on bottom
    borderTopLeftRadius: 999,
    borderTopRightRadius: 999,
    borderBottomLeftRadius: RADIUS.lg,
    borderBottomRightRadius: RADIUS.lg,
    overflow: 'hidden',
    backgroundColor: COLORS.surfaceAlt,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  info: {
    paddingTop: SPACING.sm,
    paddingHorizontal: 2,
  },
  name: {
    fontSize: 17,
    fontWeight: 'bold',
    color: COLORS.textPrimary,
    marginBottom: 2,
  },
  desc: {
    fontSize: 12,
    color: COLORS.textSecondary,
  },
});
