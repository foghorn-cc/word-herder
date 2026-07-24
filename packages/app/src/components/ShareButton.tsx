import { useState } from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';
import * as Clipboard from 'expo-clipboard';
import { GuessResult, buildShareText } from '@word-herder/engine';

export interface ShareButtonProps {
  guesses: GuessResult[];
  won: boolean;
  puzzleNumber?: number;
}

/**
 * Copies the spoiler-free emoji-grid result to the clipboard — matches
 * Wordle's own "Share" behavior (copy, then the player pastes wherever
 * they like) rather than a native share-sheet, so it works identically on
 * web and native without platform-specific Share APIs.
 */
export function ShareButton({ guesses, won, puzzleNumber }: ShareButtonProps) {
  const [copied, setCopied] = useState(false);

  const handlePress = async () => {
    const text = buildShareText(guesses, won, { puzzleNumber, url: 'https://word-herder.app' });
    await Clipboard.setStringAsync(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <Pressable style={styles.button} onPress={handlePress}>
      <Text style={styles.label}>{copied ? 'Copied!' : 'Share'}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: '#538d4e',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 6,
    marginTop: 16,
  },
  label: { color: '#ffffff', fontWeight: 'bold', fontSize: 16 },
});
