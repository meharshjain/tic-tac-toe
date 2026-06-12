import React from 'react';
import { View, StyleSheet } from 'react-native';
import Square from './Square';

export default function Board({ squares, winLine, onPress }) {
  return (
    <View style={styles.board}>
      {[0, 1, 2].map(row => (
        <View key={row} style={styles.row}>
          {[0, 1, 2].map(col => {
            const index = row * 3 + col;
            return (
              <Square
                key={index}
                value={squares[index]}
                isWinner={winLine.includes(index)}
                onPress={() => onPress(index)}
              />
            );
          })}
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  board: { gap: 8 },
  row: { flexDirection: 'row', gap: 8 },
});
