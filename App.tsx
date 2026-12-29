import './src/i18n';
import { useEffect, useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Modal, View } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { NavigationBar } from 'expo-navigation-bar';
import {
  useFonts,
  PlayfairDisplay_700Bold,
  PlayfairDisplay_600SemiBold,
} from '@expo-google-fonts/playfair-display';
import { SettingsProvider, useSettings } from './src/context/SettingsContext';
import { HorseProvider } from './src/context/HorseContext';
import { SubscriptionProvider, useSubscription } from './src/context/SubscriptionContext';
import { TrialProvider, useTrial } from './src/context/TrialContext';
import { GardeStockage } from './src/components/GardeStockage';
import { TrialBanner } from './src/components/TrialBanner';
import { RootNavigator } from './src/navigation/RootNavigator';
import { trackFirstLaunch } from './src/lib/rating';
import { PaywallScreen } from './src/screens/PaywallScreen';

// L'app est entière tant que la période gratuite court OU que l'abonnement est actif. Le paywall
// n'apparaît qu'à l'expiration, et bloque alors tout — pas d'écran d'abonnement à la première
// ouverture. Voir l'en-tête de src/utils/trial.ts pour le pourquoi.
function SubscriptionGate({ children }: { children: React.ReactNode }) {
  const { isPro, isLoading } = useSubscription();
  const { active: trialActive, isTrialLoading } = useTrial();
  const { colors } = useSettings();
  const [abonnementOuvert, setAbonnementOuvert] = useState(false);

  if (isLoading || isTrialLoading) {
    return <View style={{ flex: 1, backgroundColor: colors.background }} />;
  }
  if (!isPro && !trialActive) {
    return <PaywallScreen />;
  }
  return (
    <>
      <TrialBanner onPress={() => setAbonnementOuvert(true)} />
      {children}
      {/* Se ferme tout seul après l'achat : isPro devient vrai. */}
      <Modal visible={abonnementOuvert && !isPro} animationType="slide" onRequestClose={() => setAbonnementOuvert(false)}>
        <SafeAreaProvider>
          <PaywallScreen onClose={() => setAbonnementOuvert(false)} />
        </SafeAreaProvider>
      </Modal>
    </>
  );
}

function AppContent() {
  const { isDarkMode } = useSettings();
  useEffect(() => {
    trackFirstLaunch();
  }, []);
  return (
    <GardeStockage>
    <HorseProvider>
      <SubscriptionProvider>
        <TrialProvider>
          <SubscriptionGate>
            <RootNavigator />
          </SubscriptionGate>
        </TrialProvider>
      </SubscriptionProvider>
      <StatusBar style={isDarkMode ? 'light' : 'dark'} hidden />
      <NavigationBar hidden />
    </HorseProvider>
    </GardeStockage>
  );
}

export default function App() {
  const [fontsLoaded, fontsError] = useFonts({
    PlayfairDisplay_700Bold,
    PlayfairDisplay_600SemiBold,
  });

  // Police illisible : l'app s'ouvre avec celle du téléphone, jamais sur une page vide.
  if (!fontsLoaded && !fontsError) {
    return <View style={{ flex: 1, backgroundColor: '#FBF8F2' }} />;
  }

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <SettingsProvider>
          <AppContent />
        </SettingsProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
