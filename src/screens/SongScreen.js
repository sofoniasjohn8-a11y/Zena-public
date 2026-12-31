/**
 * SongScreen.js — Read-only song library for students.
 * Data comes from bundled JSON files — no internet, no database.
 */
import React, { useState, useMemo } from 'react';
import {
  View, StyleSheet, FlatList, TouchableOpacity, TextInput, ScrollView,
} from 'react-native';
import AppText from '../components/AppText';
import Glyph from '../components/Glyph';
import ScreenHeader from '../components/ScreenHeader';
import SongCard from '../components/SongCard';
import LevelPickerModal from '../components/LevelPickerModal';
import SongDetailModal from '../components/SongDetailModal';
import { COLORS, MAX_WIDTH, RADIUS, SPACING } from '../constants/theme';
import { ALL_SONGS, ALL_FILTER } from '../data/songLibrary';

export default function SongScreen() {
  const [level,      setLevel]      = useState(null);
  const [filterCat,  setFilterCat]  = useState(ALL_FILTER);
  const [query,      setQuery]      = useState('');
  const [detailSong, setDetailSong] = useState(null);

  const availableCats = useMemo(() => {
    if (!level) return [];
    const cats = new Set(ALL_SONGS.filter(s => s.level === level).map(s => s.category));
    return [ALL_FILTER, ...cats];
  }, [level]);

  const displayed = useMemo(() => {
    if (!level) return [];
    let list = ALL_SONGS.filter(s => s.level === level);
    if (filterCat !== ALL_FILTER) list = list.filter(s => s.category === filterCat);
    if (query.trim()) {
      const q = query.trim().toLowerCase();
      list = list.filter(s =>
        s.title?.toLowerCase().includes(q) ||
        s.singer?.toLowerCase().includes(q) ||
        s.qegnet?.includes(q) ||
        s.lyrics?.toLowerCase().includes(q)
      );
    }
    return list;
  }, [level, filterCat, query]);

  const openSong = item => {
    if (item.isBeginnerRef) {
      setLevel('ለጀማሪ');
      setFilterCat('ሰላምታ');
      setQuery(item.title);
    } else {
      setDetailSong(item);
    }
  };

  return (
    <View style={styles.container}>
      {/* Level picker renders inline — no Modal — so the tab bar stays visible */}
      {!level && (
        <LevelPickerModal
          visible={!level}
          onSelect={l => { setLevel(l); setFilterCat(ALL_FILTER); setQuery(''); }}
        />
      )}

      {level && (
        <View style={styles.column}>
          <ScreenHeader
            eyebrow="የዝማሬ ቤተ-መጻሕፍት"
            title={level}
            subtitle={`${displayed.length} ዝማሬ`}
            left={(
              <TouchableOpacity style={styles.backBtn} onPress={() => setLevel(null)} activeOpacity={0.8}>
                <Glyph size={16} color={COLORS.gold}>←</Glyph>
              </TouchableOpacity>
            )}
          />

          {/* Search */}
          <View style={styles.searchWrap}>
            <Glyph size={13} color={COLORS.goldDeep}>🔍</Glyph>
            <TextInput
              style={styles.searchInput}
              placeholder="ርዕስ ወይም ዘማሪ ፈልግ…"
              placeholderTextColor={COLORS.textMuted}
              value={query}
              onChangeText={setQuery}
            />
            {query.length > 0 && (
              <TouchableOpacity onPress={() => setQuery('')} hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
                <Glyph size={16} color={COLORS.textMuted}>×</Glyph>
              </TouchableOpacity>
            )}
          </View>

          {/* Category chips */}
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.catRow}
            style={styles.catScroll}
          >
            {availableCats.map(cat => {
              const active = filterCat === cat;
              return (
                <TouchableOpacity
                  key={cat}
                  style={[styles.chip, active ? styles.chipActive : null]}
                  onPress={() => setFilterCat(cat)}
                  activeOpacity={0.8}
                >
                  <AppText
                    numberOfLines={1}
                    style={[styles.chipTxt, { color: active ? COLORS.background : COLORS.textSecondary }]}
                  >
                    {cat}
                  </AppText>
                </TouchableOpacity>
              );
            })}
          </ScrollView>

          {/* Song list */}
          <FlatList
            data={displayed}
            keyExtractor={item => item.id}
            contentContainerStyle={styles.list}
            showsVerticalScrollIndicator={false}
            renderItem={({ item }) => <SongCard song={item} onPress={() => openSong(item)} />}
            ListEmptyComponent={(
              <View style={styles.emptyBox}>
                <View style={styles.emptyIcon}>
                  <Glyph size={26} color={COLORS.gold}>🎶</Glyph>
                </View>
                <AppText style={styles.emptyTitle}>ዝማሬ አልተገኘም</AppText>
                <AppText style={styles.emptyHint}>
                  {query ? '"✕" ይጫኑ ፍለጋ ለማጥፋት' : 'ምድብ ይምረጡ'}
                </AppText>
              </View>
            )}
          />

          <SongDetailModal song={detailSong} onClose={() => setDetailSong(null)} />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  column:    { flex: 1, width: '100%', maxWidth: MAX_WIDTH, alignSelf: 'center' },

  backBtn:   {
    width: 38, height: 38, borderRadius: 19, alignItems: 'center', justifyContent: 'center',
    backgroundColor: COLORS.goldSoft, borderWidth: 1, borderColor: COLORS.border,
  },

  searchWrap:  {
    flexDirection: 'row', alignItems: 'center', gap: SPACING.sm,
    backgroundColor: COLORS.surfaceAlt, borderRadius: RADIUS.pill,
    borderWidth: 1, borderColor: COLORS.borderStrong,
    paddingHorizontal: SPACING.lg, height: 46,
    marginHorizontal: SPACING.xl, marginTop: SPACING.lg,
  },
  searchInput: { flex: 1, fontSize: 14, color: COLORS.textPrimary, paddingVertical: 0, fontFamily: 'Nyala' },

  catScroll: { marginTop: SPACING.md, flexGrow: 0, flexShrink: 0 },
  catRow:    { paddingHorizontal: SPACING.xl, gap: SPACING.sm, paddingVertical: 2, alignItems: 'center' },
  chip:      {
    height: 34, minWidth: 64, paddingHorizontal: 14, borderRadius: RADIUS.pill,
    alignItems: 'center', justifyContent: 'center',
    borderWidth: 1, borderColor: COLORS.border, backgroundColor: COLORS.surfaceAlt,
  },
  chipActive:{ backgroundColor: COLORS.gold, borderColor: COLORS.gold },
  chipTxt:   { fontSize: 13, fontWeight: '700', lineHeight: 20 },

  list:      { paddingHorizontal: SPACING.xl, paddingTop: SPACING.lg, paddingBottom: SPACING.xxl },

  emptyBox:  { alignItems: 'center', paddingTop: 70 },
  emptyIcon: {
    width: 64, height: 64, borderRadius: 32, alignItems: 'center', justifyContent: 'center',
    backgroundColor: COLORS.goldSoft, borderWidth: 1, borderColor: COLORS.border, marginBottom: SPACING.lg,
  },
  emptyTitle:{ fontSize: 18, fontWeight: 'bold', color: COLORS.textPrimary, marginBottom: 6 },
  emptyHint: { fontSize: 13, textAlign: 'center', color: COLORS.textSecondary, paddingHorizontal: SPACING.xxl },
});
