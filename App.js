import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { LinearGradient } from 'expo-linear-gradient';
import { DarkTheme, NavigationContainer } from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import * as Font from 'expo-font';
import AppNavigator from './src/navigation/AppNavigator';
import { COLORS, RADIUS, SPACING } from './src/constants/theme';

const NAV_THEME = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,
    primary: COLORS.gold,
    background: COLORS.background,
    card: COLORS.navBg,
    text: COLORS.textPrimary,
    border: COLORS.border,
    notification: COLORS.gold,
  },
};

function Splash() {
  return (
    <LinearGradient colors={['#17130E', COLORS.background]} style={styles.splash}>
      <View style={styles.splashMark}>
        <Text style={styles.splashGlyph}>♪</Text>
      </View>
      <Text style={styles.splashTitle}>ዜና በገና</Text>
      <Text style={styles.splashSub}>መንፈሳዊ የዜማ ማሰልጠኛ ተቋም</Text>
      <View style={styles.splashRule} />
      <ActivityIndicator size="small" color={COLORS.gold} style={{ marginTop: 20 }} />
    </LinearGradient>
  );
}

export default function App() {
  const [fontLoaded, setFontLoaded] = useState(false);

  useEffect(() => {
    Font.loadAsync({ Nyala: require('./assets/nyala.ttf') })
      .catch(() => {})
      .finally(() => setFontLoaded(true));
  }, []);

  if (!fontLoaded) return <Splash />;

  return (
    <SafeAreaProvider>
      <NavigationContainer theme={NAV_THEME}>
        <StatusBar style="light" backgroundColor={COLORS.background} />
        <AppNavigator />
      </NavigationContainer>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  splash: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  splashMark: {
    width: 74, height: 74, borderRadius: RADIUS.xl,
    alignItems: 'center', justifyContent: 'center',
    backgroundColor: COLORS.goldSoft,
    borderWidth: 1, borderColor: COLORS.borderStrong,
    marginBottom: SPACING.xl,
  },
  splashGlyph: {
    fontSize: 34, lineHeight: 42, color: COLORS.gold,
  },
  splashTitle: {
    fontSize: 34, fontWeight: 'bold', color: COLORS.textPrimary,
    letterSpacing: 3, marginBottom: 8, fontFamily: 'Nyala',
  },
  splashSub: {
    fontSize: 12, color: COLORS.textSecondary, letterSpacing: 1.5,
  },
  splashRule: {
    width: 40, height: 2, backgroundColor: COLORS.gold, marginTop: SPACING.lg, opacity: 0.8,
  },
});
