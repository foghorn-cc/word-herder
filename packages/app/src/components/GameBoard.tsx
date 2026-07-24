import { StyleSheet, View } from 'react-native';
import { GuessResult, MAX_GUESSES, WORD_LENGTH } from '@word-herder/engine';
import { Tile } from './Tile';

export interface GameBoardProps {
  guesses: GuessResult[];
  currentGuess: string;
}

export function GameBoard({ guesses, currentGuess }: GameBoardProps) {
  const rows = Array.from({ length: MAX_GUESSES }, (_, rowIndex) => {
    if (rowIndex < guesses.length) return guesses[rowIndex];
    if (rowIndex === guesses.length) {
      return Array.from({ length: WORD_LENGTH }, (_, i) => ({ letter: currentGuess[i], state: undefined }));
    }
    return Array.from({ length: WORD_LENGTH }, () => ({ letter: undefined, state: undefined }));
  });

  return (
    <View style={styles.board}>
      {rows.map((row, rowIndex) => (
        <View key={rowIndex} style={styles.row}>
          {row.map((cell, cellIndex) => (
            <Tile key={cellIndex} letter={cell.letter} state={cell.state} />
          ))}
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  board: {
    alignItems: 'center',
    marginVertical: 16,
  },
  row: {
    flexDirection: 'row',
    marginBottom: 6,
  },
});
