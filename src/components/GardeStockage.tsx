import React, { Fragment, useEffect, useRef, useState } from 'react';
import { Alert, Text, TouchableOpacity, View } from 'react-native';
import { useTranslation } from 'react-i18next';
import { DatabaseZap } from 'lucide-react-native';
import { useSettings } from '../context/SettingsContext';
import { surProbleme } from '../lib/stockageSur';

/**
 * Données illisibles : l'app s'arrête sur « Réessayer » plutôt que de se montrer vide (et de laisser
 * écrire par-dessus). Écriture ratée : une alerte, l'écran garde la saisie.
 */
export function GardeStockage({ children }: { children: React.ReactNode }) {
  const { t } = useTranslation();
  const { colors } = useSettings();
  const [illisible, setIllisible] = useState(false);
  const [essai, setEssai] = useState(0);
  const derniereAlerte = useRef(0);

  useEffect(
    () =>
      surProbleme((p) => {
        if (p === 'lecture') {
          setIllisible(true);
          return;
        }
        // Une seule alerte pour une rafale d'écritures ratées.
        if (Date.now() - derniereAlerte.current < 4000) return;
        derniereAlerte.current = Date.now();
        Alert.alert(t('common.saveFailed'));
      }),
    [t]
  );

  if (illisible) {
    return (
      <View style={{ flex: 1, backgroundColor: colors.background, alignItems: 'center', justifyContent: 'center', padding: 32, gap: 20 }}>
        <DatabaseZap size={44} color={colors.accentGold} />
        <Text style={{ color: colors.text, fontSize: 17, lineHeight: 25, textAlign: 'center' }}>{t('common.loadFailed')}</Text>
        <TouchableOpacity
          accessibilityRole="button"
          onPress={() => {
            setEssai((n) => n + 1);
            setIllisible(false);
          }}
          style={{ backgroundColor: colors.primary, borderRadius: 12, minHeight: 48, paddingHorizontal: 28, justifyContent: 'center' }}
        >
          <Text style={{ color: colors.primaryText, fontSize: 16, fontWeight: '700' }}>{t('common.retry')}</Text>
        </TouchableOpacity>
      </View>
    );
  }
  return <Fragment key={essai}>{children}</Fragment>;
}
