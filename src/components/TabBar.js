import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import AppText from './AppText';
import { COLORS, RADIUS, SPACING, SHADOW } from '../constants/theme';

const TABS = [
  { name: 'HomeTab',    label: 'ዋና ገጽ',  icon: 'home',         iconActive: 'home' },
  { name: 'SongsTab',   label: 'ዝማሬዎች', icon: 'music-note',   iconActive: 'music-note' },
  { name: 'ContactTab', label: 'ያግኙን',   icon: 'phone-outline', iconActive: 'phone' },
];

/** Floating pill tab bar — active tab gets a gold pill behind the icon only,
 *  with no hard rectangle: the pill is wide enough to feel like a soft highlight. */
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
              activeOpacity={0.75}
            >
              {/* Icon with soft gold background pill when active */}
              <View style={[styles.iconPill, focused && styles.iconPillActive]}>
                <MaterialCommunityIcons
                  name={focused ? tab.iconActive : tab.icon}
                  size={22}
                  color={focused ? COLORS.gold : COLORS.navInactive}
                />
              </View>

              {/* Label */}
              <AppText style={[styles.label, focused && styles.labelActive]}>
                {tab.label}
              </AppText>

              {/* Gold dot indicator under active tab */}
              <View style={[styles.dot, focused && styles.dotActive]} />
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
  tab: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 3,
    paddingVertical: 4,
  },

  /* Soft rounded pill behind the icon — only visible when active */
  iconPill: {
    width: 48,
    height: 34,
    borderRadius: RADIUS.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconPillActive: {
    backgroundColor: COLORS.goldSoft,
  },

  label: {
    fontSize: 11,
    fontWeight: '600',
    color: COLORS.navInactive,
    letterSpacing: 0.2,
  },
  labelActive: {
    color: COLORS.gold,
    fontWeight: '800',
  },

  /* Small dot under the active tab label */
  dot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: 'transparent',
    marginTop: 1,
  },
  dotActive: {
    backgroundColor: COLORS.gold,
  },
});
