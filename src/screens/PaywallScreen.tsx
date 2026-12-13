import React, { useState } from 'react';
import { ActivityIndicator, Alert, Linking, Platform, Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useTranslation } from 'react-i18next';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { X } from 'lucide-react-native';
import { PACKAGE_TYPE, PurchasesPackage } from 'react-native-purchases';
import { useSubscription } from '../context/SubscriptionContext';
import { useSettings } from '../context/SettingsContext';
import { FONTS } from '../constants/typography';
import { PRIVACY_POLICY_URL, TERMS_OF_USE_URL } from '../constants/revenuecat';
import { useTrial } from '../context/TrialContext';
import { freeTrialDays } from '../lib/storeTrial';
import { offreIntro, remiseLisible } from '../lib/offreIntro';
import { isoler } from '../lib/bidi';

function packageLabel(pkg: PurchasesPackage, t: (key: string) => string): { title: string; period: string } {
  if (pkg.packageType === PACKAGE_TYPE.ANNUAL) {
    return { title: t('paywall.yearly'), period: t('paywall.perYear') };
  }
  return { title: t('paywall.weekly'), period: t('paywall.perWeek') };
}

/** `onClose` : ouvert par l'utilisateur pendant le mois gratuit. Sans lui, le mois est fini et l'écran bloque. */
export function PaywallScreen({ onClose }: { onClose?: () => void }) {
  const { t, i18n } = useTranslation();
  const insets = useSafeAreaInsets();
  const { daysLeft } = useTrial();
  const { colors } = useSettings();
  const { offering, introEligible, purchasePackage, restorePurchases, refreshOfferings } = useSubscription();
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [isPurchasing, setIsPurchasing] = useState(false);
  const [isRestoring, setIsRestoring] = useState(false);

  const packages = offering?.availablePackages ?? [];
  const activeId = selectedId ?? packages.find((p) => p.packageType === PACKAGE_TYPE.ANNUAL)?.identifier ?? packages[0]?.identifier ?? null;

  // Le badge dit ce que la BOUTIQUE déclare pour le forfait choisi, ou rien. Sur iPhone, le paywall
  // n'apparaît qu'après le mois gratuit géré par l'app : on le dit. Sur Android, l'essai est celui
  // de Google Play, lu dans les données ; s'il n'y en a pas, pas de badge — jamais un texte figé.
  const storeTrialDays = freeTrialDays(packages.find((p) => p.identifier === activeId)?.product);
  const badge = storeTrialDays > 0 ? t('paywall.trialDays', { count: storeTrialDays }) : onClose ? t('trial.banner', { count: daysLeft }) : Platform.OS === 'ios' ? t('paywall.trialEnded') : null;

  const handleSubscribe = async () => {
    if (!activeId) return;
    setIsPurchasing(true);
    try {
      await purchasePackage(activeId);
    } catch (error: any) {
      if (!error?.userCancelled) {
        Alert.alert(t('paywall.title'), t('paywall.purchaseError'));
      }
    } finally {
      setIsPurchasing(false);
    }
  };

  const handleRestore = async () => {
    setIsRestoring(true);
    try {
      const restoredIsPro = await restorePurchases();
      if (!restoredIsPro) {
        Alert.alert(t('paywall.title'), t('paywall.restoreNoneFound'));
      }
    } catch {
      Alert.alert(t('paywall.title'), t('paywall.purchaseError'));
    } finally {
      setIsRestoring(false);
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {onClose ? (
        <TouchableOpacity
          style={[styles.fermer, { top: insets.top + 10, backgroundColor: colors.segmentBackground }]}
          onPress={onClose}
          accessibilityRole="button"
          accessibilityLabel={t('common.close')}
          hitSlop={10}
        >
          <X size={20} color={colors.text} />
        </TouchableOpacity>
      ) : null}
      <ScrollView contentContainerStyle={[styles.content, { paddingTop: insets.top + 36, paddingBottom: insets.bottom + 32 }]}>
        <Image source={require('../../assets/horse-head-icon.png')} style={styles.embleme} resizeMode="contain" />
        <Text style={[styles.title, { color: colors.text, fontFamily: FONTS.heading }]}>{t('paywall.title')}</Text>
        <Text style={[styles.subtitle, { color: colors.textMuted }]}>{t('paywall.subtitle')}</Text>

        {badge ? (
          <View style={[styles.badge, { backgroundColor: colors.card, borderColor: colors.cardBorder }]}>
            <Text style={[styles.badgeText, { color: colors.iconGoldActive }]}>{badge}</Text>
          </View>
        ) : null}


        {!offering && (
          <View style={styles.emptyState}>
            <Text style={[styles.emptyText, { color: colors.textMuted }]}>{t('paywall.loadError')}</Text>
            <TouchableOpacity style={[styles.retryButton, { borderColor: colors.cardBorder }]} onPress={refreshOfferings}>
              <Text style={{ color: colors.text }}>{t('paywall.retry')}</Text>
            </TouchableOpacity>
          </View>
        )}

        {packages.map((pkg) => {
          const { title, period } = packageLabel(pkg, t);
          const isSelected = pkg.identifier === activeId;
          const offre = offreIntro(pkg.product, introEligible);
          return (
            <TouchableOpacity
              key={pkg.identifier}
              style={[
                styles.packageCard,
                { backgroundColor: colors.surface, borderColor: isSelected ? colors.primary : colors.cardBorder },
                isSelected && styles.packageCardSelected,
              ]}
              onPress={() => setSelectedId(pkg.identifier)}
            >
              <View style={styles.packageHead}>
                <Text style={[styles.packageTitle, { color: colors.text }]}>{title}</Text>
                {offre ? (
                  <View style={[styles.remise, { backgroundColor: colors.iconGoldActive }]}>
                    <Text style={[styles.remiseText, { color: colors.background }]}>{isoler(remiseLisible(offre.remise, i18n.language))}</Text>
                  </View>
                ) : null}
              </View>
              <Text style={[styles.packagePrice, { color: colors.text }]}>
                {isoler(offre ? offre.prix : pkg.product.priceString)}
                <Text style={{ color: colors.textMuted, fontSize: 14 }}> {offre ? t('paywall.firstYear') : period}</Text>
              </Text>
              {offre ? (
                <Text style={[styles.ensuite, { color: colors.text }]}>{t('paywall.thenPrice', { price: isoler(offre.prixEnsuite) })}</Text>
              ) : null}
            </TouchableOpacity>
          );
        })}

        <Text style={[styles.disclaimer, { color: colors.textMuted }]}>{t('paywall.trialDisclaimer')}</Text>

        <TouchableOpacity
          style={[styles.subscribeButton, { backgroundColor: colors.primary, opacity: activeId ? 1 : 0.5 }]}
          onPress={handleSubscribe}
          disabled={!activeId || isPurchasing}
        >
          {isPurchasing ? (
            <ActivityIndicator color={colors.primaryText} />
          ) : (
            <Text style={[styles.subscribeText, { color: colors.primaryText }]}>{t('paywall.subscribe')}</Text>
          )}
        </TouchableOpacity>

        <TouchableOpacity style={styles.restoreButton} onPress={handleRestore} disabled={isRestoring}>
          {isRestoring ? (
            <ActivityIndicator color={colors.textMuted} />
          ) : (
            <Text style={[styles.restoreText, { color: colors.textMuted }]}>{t('paywall.restore')}</Text>
          )}
        </TouchableOpacity>

        <View style={styles.legalRow}>
          <Text style={[styles.legalLink, { color: colors.textMuted }]} onPress={() => Linking.openURL(PRIVACY_POLICY_URL)}>
            {t('paywall.privacyPolicy')}
          </Text>
          <Text style={{ color: colors.textMuted }}> · </Text>
          <Text style={[styles.legalLink, { color: colors.textMuted }]} onPress={() => Linking.openURL(TERMS_OF_USE_URL)}>
            {t('paywall.termsOfUse')}
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: 24,
    alignItems: 'center',
  },
  fermer: {
    position: 'absolute',
    end: 16,
    zIndex: 1,
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  embleme: { width: 84, height: 84, marginBottom: 10 },
  packageHead: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 6, gap: 10 },
  remise: { borderRadius: 10, paddingVertical: 3, paddingHorizontal: 9 },
  remiseText: { fontSize: 13, fontWeight: '700' },
  ensuite: { fontSize: 15, marginTop: 4 },
  title: {
    fontSize: 30,
    textAlign: 'center',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 15,
    textAlign: 'center',
    marginBottom: 20,
  },
  badge: {
    borderWidth: 1,
    borderRadius: 20,
    paddingVertical: 6,
    paddingHorizontal: 16,
    marginBottom: 28,
  },
  badgeText: {
    fontSize: 13,
    fontWeight: '700',
  },
  emptyState: {
    alignItems: 'center',
    marginBottom: 20,
  },
  emptyText: {
    fontSize: 14,
    textAlign: 'center',
    marginBottom: 12,
  },
  retryButton: {
    borderWidth: 1,
    borderRadius: 10,
    paddingVertical: 8,
    paddingHorizontal: 20,
  },
  packageCard: {
    width: '100%',
    borderWidth: 2,
    borderRadius: 16,
    paddingVertical: 18,
    paddingHorizontal: 20,
    marginBottom: 12,
  },
  packageCardSelected: {
    borderWidth: 2,
  },
  packageTitle: {
    fontSize: 16,
    fontWeight: '700',
    flexShrink: 1,
  },
  packagePrice: {
    fontSize: 20,
    fontWeight: '700',
  },
  disclaimer: {
    fontSize: 12,
    textAlign: 'center',
    marginTop: 8,
    marginBottom: 24,
  },
  subscribeButton: {
    width: '100%',
    borderRadius: 16,
    paddingVertical: 16,
    alignItems: 'center',
    marginBottom: 16,
  },
  subscribeText: {
    fontSize: 17,
    fontWeight: '700',
  },
  restoreButton: {
    paddingVertical: 8,
  },
  restoreText: {
    fontSize: 14,
    textDecorationLine: 'underline',
  },
  legalRow: {
    flexDirection: 'row',
    marginTop: 16,
  },
  legalLink: {
    fontSize: 12,
    textDecorationLine: 'underline',
  },
});
