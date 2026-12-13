import React from 'react';
import { I18nManager, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { ChevronLeft, ChevronRight } from 'lucide-react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTranslation } from 'react-i18next';
import { useSettings } from '../context/SettingsContext';
import { useSubscription } from '../context/SubscriptionContext';
import { useTrial } from '../context/TrialContext';
import { offreIntro, remiseLisible } from '../lib/offreIntro';
import { isoler } from '../lib/bidi';

// Une ligne, en haut, pendant la période gratuite. Discrète les trois premières semaines, colorée la
// dernière : l'utilisateur doit savoir que ça finit, sans qu'on le lui crie tous les jours.
const LAST_WEEK = 7;
/** Brun cuir : le blanc ne se lisait pas sur l'or (contraste 2,4). */
const ENCRE_SUR_OR = '#3B2A20';

// Un appui ouvre l'écran d'abonnement : sans lui, une offre limitée dans le temps ne serait vue que le
// jour où le mois gratuit s'arrête.
export function TrialBanner({ onPress }: { onPress: () => void }) {
  const { t, i18n } = useTranslation();
  const { colors } = useSettings();
  const { isPro, offering, introEligible } = useSubscription();
  const { active, daysLeft } = useTrial();
  const insets = useSafeAreaInsets();

  if (isPro || !active) return null;
  const urgent = daysLeft <= LAST_WEEK;

  const offre = offering?.availablePackages.map((p) => offreIntro(p.product, introEligible)).find(Boolean);
  const encre = urgent ? ENCRE_SUR_OR : colors.textMuted;
  const Chevron = I18nManager.isRTL ? ChevronLeft : ChevronRight;

  return (
    <TouchableOpacity
      style={[
        styles.bar,
        { paddingTop: insets.top + 4, backgroundColor: urgent ? colors.accentGold : colors.card, borderBottomColor: colors.cardBorder },
      ]}
      onPress={onPress}
      accessibilityRole="button"
    >
      <View style={styles.textes}>
        <Text style={[styles.text, { color: encre }]}>{t('trial.banner', { count: daysLeft })}</Text>
        {offre ? (
          <Text style={[styles.text, styles.offre, { color: urgent ? ENCRE_SUR_OR : colors.text }]}>
            TempoJump Pro : {isoler(remiseLisible(offre.remise, i18n.language))} {t('paywall.firstYear')}
          </Text>
        ) : null}
      </View>
      <Chevron size={14} color={encre} />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  bar: { paddingBottom: 6, paddingHorizontal: 16, borderBottomWidth: StyleSheet.hairlineWidth, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6 },
  textes: { flexShrink: 1, alignItems: 'center' },
  text: { fontSize: 12, fontWeight: '600', textAlign: 'center' },
  offre: { fontWeight: '700', marginTop: 1 },
});
