import React, { useState } from 'react';
import { StyleSheet, View, Text, TouchableOpacity, SafeAreaView } from 'react-native';
import Board from './components/Board';

const WINNING_COMBOS = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6],
];

function calculateWinner(squares) {
  for (let [a, b, c] of WINNING_COMBOS) {
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return { winner: squares[a], line: [a, b, c] };
    }
  }
  return null;
}

export default function App() {
  const [squares, setSquares] = useState(Array(9).fill(null));
  const [isXNext, setIsXNext] = useState(true);
  const [scores, setScores] = useState({ X: 0, O: 0 });

  const result = calculateWinner(squares);
  const winner = result?.winner;
  const winLine = result?.line || [];
  const isDraw = !winner && squares.every(Boolean);

  function handlePress(index) {
    if (squares[index] || winner) return;
    const next = [...squares];
    next[index] = isXNext ? 'X' : 'O';
    setSquares(next);

    const newResult = calculateWinner(next);
    if (newResult) {
      setScores(prev => ({ ...prev, [newResult.winner]: prev[newResult.winner] + 1 }));
    }
    setIsXNext(!isXNext);
  }

  function resetGame() {
    setSquares(Array(9).fill(null));
    setIsXNext(true);
  }

  function resetAll() {
    resetGame();
    setScores({ X: 0, O: 0 });
  }

  const status = winner
    ? `🎉 Player ${winner} wins!`
    : isDraw
    ? "It's a draw!"
    : `Player ${isXNext ? 'X' : 'O'}'s turn`;

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Tic Tac Toe</Text>

      <View style={styles.scoreboard}>
        <View style={styles.scoreBox}>
          <Text style={styles.scoreLabel}>Player X</Text>
          <Text style={styles.scoreValue}>{scores.X}</Text>
        </View>
        <View style={styles.scoreBox}>
          <Text style={styles.scoreLabel}>Player O</Text>
          <Text style={styles.scoreValue}>{scores.O}</Text>
        </View>
      </View>

      <Text style={styles.status}>{status}</Text>

      <Board squares={squares} winLine={winLine} onPress={handlePress} />

      <TouchableOpacity style={styles.button} onPress={resetGame}>
        <Text style={styles.buttonText}>New Game</Text>
      </TouchableOpacity>
      <TouchableOpacity style={[styles.button, styles.resetButton]} onPress={resetAll}>
        <Text style={styles.buttonText}>Reset Scores</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: '#1a1a2e' },
  title: { fontSize: 36, fontWeight: 'bold', color: '#e94560', marginBottom: 20 },
  scoreboard: { flexDirection: 'row', gap: 40, marginBottom: 20 },
  scoreBox: { alignItems: 'center', backgroundColor: '#16213e', padding: 16, borderRadius: 12, minWidth: 100 },
  scoreLabel: { color: '#a0a0b0', fontSize: 14 },
  scoreValue: { color: '#fff', fontSize: 32, fontWeight: 'bold' },
  status: { fontSize: 20, color: '#e0e0e0', marginBottom: 24 },
  button: { marginTop: 16, backgroundColor: '#e94560', paddingVertical: 12, paddingHorizontal: 40, borderRadius: 10 },
  resetButton: { backgroundColor: '#444466' },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: '600' },
});
