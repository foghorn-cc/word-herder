import { useCallback, useEffect, useState } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { computeStats, MAX_GUESSES, Stats } from '@word-herder/engine';
import { backend } from '../backend';

export interface StatsScreenProps {
  onBack: () => void;
}

export function StatsScreen({ onBack }: StatsScreenProps) {
  const [stats, setStats] = useState<Stats | null>(null);
  const [history, setHistory] = useState<{ date: string; won: boolean; guessCount: number }[]>([]);
  const [resetting, setResetting] = useState(false);

  const load = useCallback(async () => {
    const [rawStats, rawHistory] = await Promise.all([
      backend.getStatsHistory().then((h) => computeStats(h)),
      backend.getStatsHistory(),
    ]);
    setStats(rawStats);
    setHistory(rawHistory);
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const handleReset = useCallback(async () => {
    setResetting(true);
    await backend.resetStats();
    await load();
    setResetting(false);
  }, [load]);

  if (!stats) {
    return (
      <View style={styles.center}>
        <Text style={styles.empty}>Loading stats…</Text>
      </View>
    );
  }

  const maxCount = Math.max(1, ...stats.guessDistribution);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Pressable onPress={onBack}>
          <Text style={styles.back}>← Back</Text>
        </Pressable>
        <Text style={styles.title}>Stats</Text>
        <Pressable onPress={handleReset} disabled={resetting}>
          <Text style={styles.reset}>{resetting ? 'Resetting…' : 'Reset'}</Text>
        </Pressable>
      </View>

      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.summaryRow}>
          <StatCard label="Played" value={`${stats.guessDistribution.reduce((a, b) => a + b, 0) + stats.gamesPlayed - stats.guessDistribution.reduce((a, b) => a + b, 0)}`} />
          <StatCard label="Win %" value={`${stats.winPercent}%`} />
          <StatCard label="Streak" value={`${stats.currentStreak}`} />
        </View>
        <View style={styles.summaryRow}>
          <StatCard label="Max Streak" value={`${stats.maxStreak}`} />
          <StatCard label="Games" value={`${stats.gamesPlayed}`} />
        </View>

        <Text style={styles.sectionTitle}>Guess Distribution</Text>
        <View style={styles.distribution}>
          {stats.guessDistribution.map((count, index) => {
            const width = Math.max(8, (count / maxCount) * 100);
            return (
              <View key={index} style={styles.distributionRow}>
                <Text style={styles.distributionLabel}>{index + 1}</Text>
                <View style={styles.distributionBarContainer}>
                  <View style={[styles.distributionBar, { width: `${width}%`, backgroundColor: count > 0 ? '#538d4e' : '#3a3a3c' }]} />
                  <Text style={styles.distributionCount}>{count}</Text>
                </View>
              </View>
            );
          })}
        </View>

        <Text style={styles.sectionTitle}>History</Text>
        {history.length === 0 ? (
          <Text style={styles.empty}>No games played yet.</Text>
        ) : (
          history
            .slice()
            .sort((a, b) => b.date.localeCompare(a.date))
            .map((entry) => (
              <View key={`${entry.date}-${entry.guessCount}`} style={styles.historyRow}>
                <Text style={styles.historyDate}>{entry.date}</Text>
                <Text style={[styles.historyResult, entry.won ? styles.win : styles.loss]}>
                  {entry.won ? 'Won' : 'Lost'}
                </Text>
                <Text style={styles.historyGuesses}>{entry.guessCount}/{MAX_GUESSES}</Text>
              </View>
            ))
        )}
      </ScrollView>
    </View>
  );
}

function StatCard({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.statCard}>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#121213' },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: '#121213' },
  scroll: { padding: 16, paddingBottom: 32 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#3a3a3c',
  },
  back: { color: '#d7dadc', fontSize: 16 },
  title: { color: '#ffffff', fontSize: 18, fontWeight: '700' },
  reset: { color: '#ef4444', fontSize: 14, fontWeight: '600' },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#1e1e1e',
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 8,
    marginHorizontal: 4,
    alignItems: 'center',
  },
  statValue: { color: '#ffffff', fontSize: 20, fontWeight: '700' },
  statLabel: { color: '#d7dadc', fontSize: 12, marginTop: 4 },
  sectionTitle: { color: '#ffffff', fontSize: 16, fontWeight: '700', marginTop: 16, marginBottom: 8 },
  distribution: { backgroundColor: '#1e1e1e', borderRadius: 8, padding: 12 },
  distributionRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 6 },
  distributionLabel: { color: '#d7dadc', width: 16, fontSize: 14, fontWeight: '600' },
  distributionBarContainer: { flex: 1, flexDirection: 'row', alignItems: 'center', marginLeft: 8 },
  distributionBar: { height: 20, borderRadius: 4 },
  distributionCount: { color: '#ffffff', marginLeft: 8, fontSize: 14, fontWeight: '700', minWidth: 20 },
  empty: { color: '#d7dadc', fontSize: 14 },
  historyRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#1e1e1e',
    borderRadius: 8,
    padding: 12,
    marginBottom: 8,
  },
  historyDate: { color: '#ffffff', fontSize: 14, fontWeight: '600' },
  historyResult: { fontSize: 14, fontWeight: '700' },
  win: { color: '#538d4e' },
  loss: { color: '#ef4444' },
  historyGuesses: { color: '#d7dadc', fontSize: 14 },
});
