import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import AppText from './AppText';
import { COLORS, RADIUS, SPACING, SHADOW } from '../constants/theme';

const TABS = [
  { name: 'HomeTab',    label: 'ዋና ገጽ',   icon: '🏠' },
  { name: 'SongsTab',   label: 'ዝማሬዎች',  icon: '🎵' },
  { name: 'ContactTab', label: 'ያግኙን',    icon: '📬' },
];

/** Floating pill tab bar in the app's ink-and-gold palette. */
export default function TabBar({ state, navigation }) {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.wrap, { paddingBottom: Math.max(insets.bottom, SPACING.md) }]}>
      <View style={styles.bar}>
        {state.routes.map((route, index) => {
          const focused = state.index === index;
          const tab = TABS.find(t => t.name === route.name) ?? TABS[0];

          return (
            <TouchableOpacity
              key={route.key}
              style={styles.tab}
              onPress={() => navigation.navigate(route.name)}
              activeOpacity={0.8}
            >
              <View style={[styles.iconWrap, focused && styles.iconWrapActive]}>
                <AppText style={styles.icon}>{tab.icon}</AppText>
              </View>
              <AppText style={[styles.label, { color: focused ? COLORS.gold : COLORS.navInactive }]}>
                {tab.label}
              </AppText>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.sm,
    backgroundColor: 'transparent',
  },
  bar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.navBg,
    borderRadius: RADIUS.xl,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingVertical: SPACING.sm,
    paddingHorizontal: SPACING.sm,
    ...SHADOW.card,
  },
  tab:            { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 3, paddingVertical: 4 },
  iconWrap:       { minWidth: 40, height: 26, borderRadius: RADIUS.pill, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 10 },
  iconWrapActive: { backgroundColor: COLORS.goldSoft, borderWidth: 1, borderColor: COLORS.borderStrong },
  icon:           { fontSize: 15, lineHeight: 20 },
  label:          { fontSize: 11, fontWeight: '700', letterSpacing: 0.3 },
});
