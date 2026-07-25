import { useCallback, useEffect, useState } from 'react';
import { ActivityIndicator, Platform, StyleSheet, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { GameState, todayKey } from '@word-herder/engine';
import { backend, EntitlementStatus } from './src/backend';
import { GameScreen } from './src/screens/GameScreen';
import { PaywallScreen } from './src/screens/PaywallScreen';
import { StatsScreen } from './src/screens/StatsScreen';

const isWeb = Platform.OS === 'web';

/**
 * Toggle extra features on web for dev/debug. Set to false before release
 * to keep the web tier play-only (no stats/paywall flow).
 */
const ENABLE_WEB_EXTRA = true;

export default function App() {
  if (isWeb && !ENABLE_WEB_EXTRA) {
    return (
      <View style={styles.container}>
        <GameScreen />
        <StatusBar style="light" />
      </View>
    );
  }
  return <NativeApp />;
}

function NativeApp() {
  const [entitlement, setEntitlement] = useState<EntitlementStatus | null>(null);
  const [hasPlayedFree, setHasPlayedFree] = useState<boolean | null>(null);
  const [justFinishedFree, setJustFinishedFree] = useState(false);
  const [showStats, setShowStats] = useState(false);

  useEffect(() => {
    if (isWeb) {
      setEntitlement('unlocked');
      setHasPlayedFree(false);
      return;
    }
    Promise.all([backend.getEntitlementStatus(), backend.hasPlayedFreePuzzle()]).then(
      ([entitlementStatus, playedFree]) => {
        setEntitlement(entitlementStatus);
        setHasPlayedFree(playedFree);
      },
    );
  }, []);

  const handleUnlockedGameFinished = useCallback((game: GameState) => {
    backend.recordGameResult({
      date: todayKey(),
      won: game.status === 'won',
      guessCount: game.guesses.length,
    });
  }, []);

  const handleFreeGameFinished = useCallback(() => {
    backend.markFreePuzzlePlayed();
    setJustFinishedFree(true);
  }, []);

  const handlePurchased = useCallback(() => {
    setEntitlement('unlocked');
  }, []);

  if (entitlement == null || hasPlayedFree == null) {
    return (
      <View style={styles.center}>
        <ActivityIndicator />
      </View>
    );
  }

  const showPaywall = entitlement === 'locked' && (hasPlayedFree || justFinishedFree);

  return (
    <View style={styles.container}>
      {showStats ? (
        <StatsScreen onBack={() => setShowStats(false)} />
      ) : entitlement === 'unlocked' ? (
        <GameScreen onGameFinished={handleUnlockedGameFinished} onOpenStats={() => setShowStats(true)} />
      ) : showPaywall ? (
        <PaywallScreen onPurchased={handlePurchased} />
      ) : (
        <GameScreen onGameFinished={handleFreeGameFinished} onOpenStats={() => setShowStats(true)} />
      )}
      <StatusBar style="light" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#121213' },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: '#121213' },
});
