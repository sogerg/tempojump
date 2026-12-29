import React from 'react';
import { I18nManager, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useTranslation } from 'react-i18next';
import { useNavigation } from '@react-navigation/native';
import { useSettings } from '../context/SettingsContext';
import { FONTS } from '../constants/typography';
import { ScreenWatermark } from '../components/ScreenWatermark';
import { ChevronLeft, ChevronRight, Footprints, Map, Ruler, Timer } from 'lucide-react-native';

const MENU_ITEMS: {
  route: string;
  labelKey: string;
  descriptionKey: string;
  icon: React.ComponentType<{ size?: number; color?: string }>;
}[] = [
  { route: 'RecoList', labelKey: 'nav.recos', descriptionKey: 'reco.listSubtitle', icon: Footprints },
  { route: 'CoursePlan', labelKey: 'nav.coursePlan', descriptionKey: 'coursePlan.subtitle', icon: Map },
  { route: 'Metronome', labelKey: 'nav.metronome', descriptionKey: 'metronome.subtitle', icon: Timer },
  { route: 'Exercices', labelKey: 'nav.exercises', descriptionKey: 'exercises.subtitle', icon: Ruler },
];

export function MoreScreen() {
  const { t } = useTranslation();
  const { colors } = useSettings();
  const navigation = useNavigation();
  const Suite = I18nManager.isRTL ? ChevronLeft : ChevronRight;

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <ScreenWatermark />
      <ScrollView contentContainerStyle={styles.content}>
      {MENU_ITEMS.map((item) => (
        <TouchableOpacity
          key={item.route}
          style={[styles.row, { borderColor: colors.cardBorder, backgroundColor: colors.surface }]}
          accessibilityRole="button"
          onPress={() => navigation.navigate(item.route as never)}
        >
          <View style={styles.rowLeft}>
            <View style={[styles.pastille, { backgroundColor: colors.segmentBackground, borderColor: colors.cardBorder }]}>
              <item.icon size={24} color={colors.accentGold} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={[styles.rowText, { color: colors.text, fontFamily: FONTS.heading }]}>{t(item.labelKey)}</Text>
              <Text style={[styles.description, { color: colors.textMuted }]}>{t(item.descriptionKey)}</Text>
            </View>
          </View>
          <Suite size={20} color={colors.accentGold} />
        </TouchableOpacity>
      ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  content: {
    padding: 20,
    paddingBottom: 60,
  },
  pastille: { width: 48, height: 48, borderRadius: 24, borderWidth: 1, alignItems: 'center', justifyContent: 'center' },
  description: { fontSize: 13, lineHeight: 18, marginTop: 3, textAlign: 'left' },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 14,
    paddingVertical: 16,
    paddingHorizontal: 16,
    marginBottom: 14,
    gap: 8,
  },
  rowLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    flex: 1,
  },
  rowText: {
    fontSize: 19,
    textAlign: 'left',
  },
});
