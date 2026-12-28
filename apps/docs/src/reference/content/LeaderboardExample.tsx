import { useState, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { Button, Leaderboard, type Player } from '@everykit/ui';

const PLAYERS: readonly Player[] = [
  { id: 'saga', name: 'Saga', score: 4820, variant: 'primary' },
  { id: 'dev', name: 'Dev', score: 4515 },
  { id: 'luca', name: 'Luca', score: 4390, variant: 'primary' },
  { id: 'wren', name: 'Wren', score: 3875 },
  { id: 'emre', name: 'Emre', score: 3340 },
  { id: 'me', name: 'Kaya', score: 3290 },
  { id: 'tova', name: 'Tova', score: 3105 },
  { id: 'ian', name: 'Ian', score: 2760 },
];

const LeaderboardExample: FC = () => {
  const [bonus, setBonus] = useState<number>(0);

  return (
    <View style={styles.game}>
      <Leaderboard
        players={PLAYERS.map((player) =>
          player.id === 'me' ? { ...player, score: player.score + bonus } : player,
        )}
        me="me"
      />
      <Button onPress={() => setBonus(bonus + 200)}>Win 200 points</Button>
    </View>
  );
};

const styles = StyleSheet.create({
  game: { gap: 16 },
});

export { LeaderboardExample };
