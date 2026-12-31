import React from 'react';
import { Text } from 'react-native';
import { COLORS } from '../constants/theme';

/**
 * Monochrome symbol glyph (arrows, notes, marks).
 * Uses the platform font on purpose — no icon font to download.
 */
export default function Glyph({ children, size = 14, color = COLORS.textPrimary, style }) {
  return (
    <Text
      style={[{ fontSize: size, lineHeight: Math.round(size * 1.35), color }, style]}
      allowFontScaling={false}
    >
      {children}
    </Text>
  );
}
