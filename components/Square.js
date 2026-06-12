import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';

export default function Square({ value, isWinner, onPress }) {
  return (
    <TouchableOpacity
      style={[styles.square, isWinner && styles.winnerSquare]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <Text style={[styles.text, value === 'X' ? styles.xText : styles.oText]}>
        {value}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  square: {
    width: 100,
    height: 100,
    backgroundColor: '#16213e',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  winnerSquare: { backgroundColor: '#2a4a2a', borderWidth: 2, borderColor: '#4caf50' },
  text: { fontSize: 48, fontWeight: 'bold' },
  xText: { color: '#e94560' },
  oText: { color: '#4fc3f7' },
});
