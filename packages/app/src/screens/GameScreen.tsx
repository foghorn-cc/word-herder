import { useCallback, useEffect, useState } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';
import {
  GameState,
  WORD_LENGTH,
  applyGuess,
  createGame,
  todayKey,
} from '@word-herder/engine';
import { backend } from '../backend';
import { GameBoard } from '../components/GameBoard';
import { Keyboard } from '../components/Keyboard';
import { ShareButton } from '../components/ShareButton';

export interface GameScreenProps {
  /** Called once when the puzzle resolves (won or lost) — not on every render. */
  onGameFinished?: (game: GameState) => void;
  onOpenStats?: () => void;
}

export function GameScreen({ onGameFinished, onOpenStats }: GameScreenProps) {
  const [game, setGame] = useState<GameState | null>(null);
  const [currentGuess, setCurrentGuess] = useState('');
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    backend.getWordOfDay(todayKey()).then((word) => {
      if (!cancelled) setGame(createGame(word));
    });
    return () => {
      cancelled = true;
    };
  }, []);

  const finished = game != null && game.status !== 'in-progress';

  const handleKeyPress = useCallback(
    (key: string) => {
      if (!game || finished) return;

      if (key === 'BACKSPACE') {
        setMessage(null);
        setCurrentGuess((g) => g.slice(0, -1));
        return;
      }

      if (key === 'ENTER') {
        if (currentGuess.length !== WORD_LENGTH) {
          setMessage('Not enough letters');
          return;
        }
        const outcome = applyGuess(game, currentGuess);
        if (!outcome.ok) {
          setMessage(outcome.reason === 'not-a-word' ? 'Not a valid word' : 'Something went wrong');
          return;
        }
        setMessage(null);
        setCurrentGuess('');
        setGame(outcome.game);
        if (outcome.game.status !== 'in-progress') {
          onGameFinished?.(outcome.game);
        }
        return;
      }

      // Single letter key.
      setMessage(null);
      setCurrentGuess((g) => (g.length < WORD_LENGTH ? g + key : g));
    },
    [game, currentGuess, finished, onGameFinished],
  );

  if (!game) {
    return (
      <View style={styles.center}>
        <ActivityIndicator />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.topBar}>
        <Text style={styles.topTitle}>word-herder</Text>
        <Pressable onPress={onOpenStats}>
          <Text style={styles.topAction}>Stats</Text>
        </Pressable>
      </View>
      <GameBoard guesses={game.guesses} currentGuess={currentGuess} />
      {message && <Text style={styles.message}>{message}</Text>}
      {finished ? (
        <View style={styles.resultBanner}>
          <Text style={styles.resultText}>
            {game.status === 'won'
              ? `You got it in ${game.guesses.length}/6!`
              : `Out of guesses — it was "${game.answer.toUpperCase()}"`}
          </Text>
          <ShareButton guesses={game.guesses} won={game.status === 'won'} />
        </View>
      ) : (
        <Keyboard guesses={game.guesses} onKeyPress={handleKeyPress} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', paddingTop: 16 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  message: { color: '#ffffff', marginBottom: 8, fontWeight: '600' },
  resultBanner: { alignItems: 'center', marginTop: 16 },
  resultText: { color: '#ffffff', fontSize: 18, fontWeight: 'bold', textAlign: 'center', paddingHorizontal: 24 },
  topBar: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#3a3a3c',
  },
  topTitle: { color: '#ffffff', fontSize: 18, fontWeight: '700' },
  topAction: { color: '#d7dadc', fontSize: 16, fontWeight: '600' },
});
