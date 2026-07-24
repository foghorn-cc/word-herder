import { StyleSheet, Text, View } from 'react-native';
import { LetterState } from '@word-herder/engine';

const COLORS: Record<LetterState | 'empty' | 'pending', { bg: string; border: string; text: string }> = {
  correct: { bg: '#538d4e', border: '#538d4e', text: '#ffffff' },
  present: { bg: '#b59f3b', border: '#b59f3b', text: '#ffffff' },
  absent: { bg: '#3a3a3c', border: '#3a3a3c', text: '#ffffff' },
  pending: { bg: 'transparent', border: '#565758', text: '#ffffff' },
  empty: { bg: 'transparent', border: '#3a3a3c', text: '#ffffff' },
};

export interface TileProps {
  letter?: string;
  state?: LetterState;
}

export function Tile({ letter, state }: TileProps) {
  const colors = COLORS[state ?? (letter ? 'pending' : 'empty')];
  return (
    <View style={[styles.tile, { backgroundColor: colors.bg, borderColor: colors.border }]}>
      <Text style={[styles.letter, { color: colors.text }]}>{letter?.toUpperCase() ?? ''}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  tile: {
    width: 52,
    height: 52,
    borderWidth: 2,
    marginHorizontal: 3,
    alignItems: 'center',
    justifyContent: 'center',
  },
  letter: {
    fontSize: 28,
    fontWeight: 'bold',
  },
});
