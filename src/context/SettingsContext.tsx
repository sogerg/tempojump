import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { useColorScheme } from 'react-native';
import i18n from '../i18n';
import { DEFAULT_LANGUAGE, SUPPORTED_LANGUAGE_CODES } from '../i18n/languages';
import { darkColors, lightColors, ThemeColors } from '../constants/colors';
import { detectDeviceUnitSystem, UnitSystem } from '../lib/units';
import { appliquerSens } from '../lib/sens';
import {
  loadDarkMode,
  loadLanguage,
  loadUnitSystem,
  saveDarkMode,
  saveLanguage,
  saveUnitSystem,
} from '../lib/storage';

interface SettingsContextValue {
  language: string;
  setLanguage: (code: string) => Promise<void>;
  unitSystem: UnitSystem;
  setUnitSystem: (system: UnitSystem) => Promise<void>;
  isDarkMode: boolean;
  setIsDarkMode: (value: boolean) => Promise<void>;
  colors: ThemeColors;
  isLoading: boolean;
}

const SettingsContext = createContext<SettingsContextValue | null>(null);

export function SettingsProvider({ children }: { children: React.ReactNode }) {
  const systemScheme = useColorScheme();
  const [language, setLanguageState] = useState(i18n.language || DEFAULT_LANGUAGE);
  const [unitSystem, setUnitSystemState] = useState<UnitSystem>(detectDeviceUnitSystem);
  const [isDarkMode, setIsDarkModeState] = useState(systemScheme === 'dark');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    (async () => {
      const [storedLanguage, storedUnitSystem, storedDarkMode] = await Promise.all([
        // Réglage illisible : celui du téléphone, sans bloquer l'ouverture.
        loadLanguage().catch(() => null),
        loadUnitSystem().catch(() => null),
        loadDarkMode().catch(() => null),
      ]);

      if (storedLanguage && SUPPORTED_LANGUAGE_CODES.includes(storedLanguage)) {
        setLanguageState(storedLanguage);
        await i18n.changeLanguage(storedLanguage);
      }
      void appliquerSens(i18n.language);
      if (storedUnitSystem) {
        setUnitSystemState(storedUnitSystem);
      }
      if (storedDarkMode !== null) {
        setIsDarkModeState(storedDarkMode);
      }
      setIsLoading(false);
    })();
  }, []);

  const setLanguage = async (code: string) => {
    setLanguageState(code);
    await i18n.changeLanguage(code);
    await saveLanguage(code);
    await appliquerSens(code, true);
  };

  const setUnitSystem = async (system: UnitSystem) => {
    setUnitSystemState(system);
    await saveUnitSystem(system);
  };

  const setIsDarkMode = async (value: boolean) => {
    setIsDarkModeState(value);
    await saveDarkMode(value);
  };

  const colors = useMemo(() => (isDarkMode ? darkColors : lightColors), [isDarkMode]);

  const value: SettingsContextValue = {
    language,
    setLanguage,
    unitSystem,
    setUnitSystem,
    isDarkMode,
    setIsDarkMode,
    colors,
    isLoading,
  };

  return <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>;
}

export function useSettings(): SettingsContextValue {
  const ctx = useContext(SettingsContext);
  if (!ctx) throw new Error('useSettings must be used within a SettingsProvider');
  return ctx;
}
