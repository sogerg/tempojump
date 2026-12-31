import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { useNavigation } from '@react-navigation/native';
import { useTranslation } from 'react-i18next';
import { BookOpen, Ellipsis, ListChecks } from 'lucide-react-native';
import { ConverterScreen } from '../screens/ConverterScreen';
import { ChecklistScreen } from '../screens/ChecklistScreen';
import { JournalScreen } from '../screens/JournalScreen';
import { MoreScreen } from '../screens/MoreScreen';
import { useSettings } from '../context/SettingsContext';
import { FONTS } from '../constants/typography';

const Tab = createBottomTabNavigator();

function CavalierJumpIcon({ size = 24, color }: { size?: number; color?: string }) {
  return (
    <Image
      source={require('../../assets/cavalier-jump-tab-icon.png')}
      style={[styles.tabIcon, { width: size, height: size, tintColor: color }]}
      resizeMode="contain"
    />
  );
}

const TAB_ICONS: Record<string, React.ComponentType<{ size?: number; color?: string }>> = {
  Convertisseur: CavalierJumpIcon,
  Checklist: ListChecks,
  Journal: BookOpen,
  Plus: Ellipsis,
};

/** Libellé d'onglet : la police se réduit au lieu de couper le mot (grande police, langues longues). */
function LibelleOnglet({ color, texte }: { color: string; texte: string }) {
  return (
    <Text numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.65} maxFontSizeMultiplier={1.3} style={[styles.libelle, { color }]}>
      {texte}
    </Text>
  );
}

export function BottomTabNavigator() {
  const { t } = useTranslation();
  const { colors } = useSettings();
  const navigation = useNavigation();

  const headerRight = () => (
    <TouchableOpacity onPress={() => navigation.navigate('Settings' as never)} style={styles.settingsButton}>
      <Image source={require('../../assets/menu-button-icon.png')} style={styles.menuIcon} resizeMode="contain" />
    </TouchableOpacity>
  );

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: true,
        headerRight,
        headerStatusBarHeight: 14,
        tabBarLabel: ({ color, children }) => <LibelleOnglet color={color as string} texte={children} />,
        tabBarActiveTintColor: colors.iconGoldActive,
        tabBarInactiveTintColor: colors.ongletInactif,
        tabBarStyle: { backgroundColor: colors.barBackground, borderTopColor: colors.border },
        headerStyle: { backgroundColor: colors.barBackground, height: 64 },
        headerTitleStyle: { color: colors.text, fontFamily: FONTS.heading, fontSize: 20 },
        tabBarIcon: ({ color, size }: { color: string; size: number }) => {
          const Icon = TAB_ICONS[route.name] ?? CavalierJumpIcon;
          return <Icon size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen
        name="Convertisseur"
        options={{ tabBarLabel: ({ color }) => <LibelleOnglet color={color as string} texte={t('nav.converter')} />, tabBarAccessibilityLabel: t('nav.converter'), title: t('converter.headerTitle') }}
        component={ConverterScreen}
      />
      <Tab.Screen name="Checklist" options={{ title: t('nav.checklist') }} component={ChecklistScreen} />
      <Tab.Screen name="Journal" options={{ title: t('nav.journal') }} component={JournalScreen} />
      <Tab.Screen name="Plus" options={{ title: t('nav.more') }} component={MoreScreen} />
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({
  settingsButton: {
    marginRight: 16,
  },
  libelle: {
    fontSize: 11,
    fontWeight: '500',
    textAlign: 'center',
    alignSelf: 'stretch',
    paddingHorizontal: 1,
  },
  tabIcon: {
    marginBottom: -2,
  },
  menuIcon: {
    width: 38,
    height: 38,
  },
});
