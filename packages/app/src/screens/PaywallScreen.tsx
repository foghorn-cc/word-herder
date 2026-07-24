import { useState } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';
import { backend } from '../backend';

export interface PaywallScreenProps {
  onPurchased: () => void;
}

/**
 * Shown on iOS/Android once the free puzzle is used up. `backend.purchase()`
 * is the RevenueCat one-time-purchase call once that's wired up — today it's
 * the stub, which unlocks immediately with no real payment.
 */
export function PaywallScreen({ onPurchased }: PaywallScreenProps) {
  const [purchasing, setPurchasing] = useState(false);

  const handlePurchase = async () => {
    setPurchasing(true);
    await backend.purchase();
    setPurchasing(false);
    onPurchased();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Unlock word-herder</Text>
      <Text style={styles.body}>
        You've played today's free puzzle. A one-time purchase unlocks unlimited daily puzzles, an
        account, and cross-device stats & streaks.
      </Text>
      <Pressable style={styles.button} onPress={handlePurchase} disabled={purchasing}>
        {purchasing ? <ActivityIndicator color="#ffffff" /> : <Text style={styles.buttonLabel}>Purchase</Text>}
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 32 },
  title: { color: '#ffffff', fontSize: 24, fontWeight: 'bold', marginBottom: 16 },
  body: { color: '#d7dadc', fontSize: 15, textAlign: 'center', marginBottom: 24, lineHeight: 22 },
  button: { backgroundColor: '#538d4e', paddingVertical: 14, paddingHorizontal: 32, borderRadius: 6 },
  buttonLabel: { color: '#ffffff', fontWeight: 'bold', fontSize: 16 },
});
