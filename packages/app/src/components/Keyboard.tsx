import { useEffect } from 'react';
import { Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { GuessResult, LetterState } from '@word-herder/engine';

const ROWS = ['qwertyuiop', 'asdfghjkl', 'zxcvbnm'];

const STATE_PRIORITY: Record<LetterState, number> = { absent: 0, present: 1, correct: 2 };

function bestKnownStates(guesses: GuessResult[]): Record<string, LetterState> {
  const best: Record<string, LetterState> = {};
  for (const guess of guesses) {
    for (const { letter, state } of guess) {
      if (!best[letter] || STATE_PRIORITY[state] > STATE_PRIORITY[best[letter]]) {
        best[letter] = state;
      }
    }
  }
  return best;
}

const KEY_COLORS: Record<LetterState | 'default', string> = {
  correct: '#538d4e',
  present: '#b59f3b',
  absent: '#3a3a3c',
  default: '#818384',
};

export interface KeyboardProps {
  guesses: GuessResult[];
  onKeyPress: (key: string) => void;
  disabled?: boolean;
}

export function Keyboard({ guesses, onKeyPress, disabled }: KeyboardProps) {
  const letterStates = bestKnownStates(guesses);

  // Physical keyboard support — web only; native devices use the on-screen
  // keys (and, if they want, their OS keyboard which we don't intercept).
  useEffect(() => {
    if (Platform.OS !== 'web' || disabled) return;
    const handler = (event: KeyboardEvent) => {
      if (event.key === 'Enter') onKeyPress('ENTER');
      else if (event.key === 'Backspace') onKeyPress('BACKSPACE');
      else if (/^[a-zA-Z]$/.test(event.key)) onKeyPress(event.key.toLowerCase());
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [onKeyPress, disabled]);

  const renderKey = (key: string, label = key.toUpperCase(), wide = false) => {
    const bg = key.length === 1 ? KEY_COLORS[letterStates[key] ?? 'default'] : KEY_COLORS.default;
    return (
      <Pressable
        key={key}
        disabled={disabled}
        onPress={() => onKeyPress(key)}
        style={[styles.key, wide && styles.wideKey, { backgroundColor: bg }]}
      >
        <Text style={styles.keyLabel}>{label}</Text>
      </Pressable>
    );
  };

  return (
    <View style={styles.keyboard}>
      {ROWS.map((row, i) => (
        <View key={i} style={styles.row}>
          {i === ROWS.length - 1 && renderKey('ENTER', 'Enter', true)}
          {row.split('').map((letter) => renderKey(letter))}
          {i === ROWS.length - 1 && renderKey('BACKSPACE', '⌫', true)}
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  keyboard: { alignItems: 'center', marginTop: 8 },
  row: { flexDirection: 'row', marginBottom: 6 },
  key: {
    minWidth: 32,
    height: 46,
    borderRadius: 4,
    marginHorizontal: 2,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 6,
  },
  wideKey: { minWidth: 52 },
  keyLabel: { color: '#ffffff', fontWeight: 'bold', fontSize: 13 },
});
