import React from 'react';
import { Text } from 'react-native';
import { COLORS, FONTS } from '../constants/theme';

/** Text that always uses the Amharic face and the app's default ink. */
export default function AppText({ style, ...props }) {
  return (
    <Text
      {...props}
      style={[{ fontFamily: FONTS.amharic, color: COLORS.textPrimary }, style]}
    />
  );
}
