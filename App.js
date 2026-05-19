import React, { useState } from "react";
import {
  View,
  Text,
  Pressable,
  FlatList,
  StyleSheet,
  SafeAreaView,
} from "react-native";

export default function App() {
  const [players, setPlayers] = useState([
    { id: "1", name: "Messi", likes: 0, dislikes: 0 },
    { id: "2", name: "Ronaldo", likes: 0, dislikes: 0 },
    { id: "3", name: "Luis Díaz", likes: 0, dislikes: 0 },
    { id: "4", name: "Neymar", likes: 0, dislikes: 0 },
    { id: "5", name: "Mbappé", likes: 0, dislikes: 0 },
    { id: "6", name: "Vinicius", likes: 0, dislikes: 0 },
    { id: "7", name: "Yamine Lamal", likes: 0, dislikes: 0 },
    { id: "8", name: "Valverde", likes: 0, dislikes: 0 },
    { id: "9", name: "Harry Kane", likes: 0, dislikes: 0 },
    { id: "10", name: "Rodallega", likes: 0, dislikes: 0 },
    { id: "11", name: "James Rodríguez", likes: 0, dislikes: 0 },
    { id: "12", name: "Haaland", likes: 0, dislikes: 0 },
  ]);

  function giveLike(id) {
    const updatedPlayers = players.map((player) => {
      if (player.id === id) {
        return {
          ...player,
          likes: player.likes + 1,
        };
      }

      return player;
    });

    setPlayers(updatedPlayers);
  }

  function giveDislike(id) {
    const updatedPlayers = players.map((player) => {
      if (player.id === id) {
        return {
          ...player,
          dislikes: player.dislikes + 1,
        };
      }

      return player;
    });

    setPlayers(updatedPlayers);
  }

  const totalLikes = players.reduce((total, player) => {
    return total + player.likes;
  }, 0);

  const totalDislikes = players.reduce((total, player) => {
    return total + player.dislikes;
  }, 0);

  const totalVotes = totalLikes + totalDislikes;

  function renderPlayer({ item }) {
    return (
      <View style={styles.card}>
        <View style={styles.playerInfo}>
          <Text style={styles.playerEmoji}>⚽</Text>
          <View>
            <Text style={styles.playerName}>{item.name}</Text>
            <Text style={styles.playerVotes}>
              👍 {item.likes} likes | 👎 {item.dislikes} dislikes
            </Text>
          </View>
        </View>

        <View style={styles.buttonsContainer}>
          <Pressable
            onPress={() => giveLike(item.id)}
            style={({ pressed }) => [
              styles.button,
              styles.likeButton,
              pressed && styles.buttonPressed,
            ]}
          >
            <Text style={styles.buttonText}>Like</Text>
          </Pressable>

          <Pressable
            onPress={() => giveDislike(item.id)}
            style={({ pressed }) => [
              styles.button,
              styles.dislikeButton,
              pressed && styles.buttonPressed,
            ]}
          >
            <Text style={styles.buttonText}>Dislike</Text>
          </Pressable>
        </View>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.outerContainer}>
        <View style={styles.phoneFrame}>
          <View style={styles.phoneTop} />
          <View style={styles.phoneScreen}>
            <Text style={styles.title}>El mejor jugador del mundo</Text>
            <Text style={styles.subtitle}>Vota por tus favoritos</Text>

            <View style={styles.counterBox}>
              <View style={styles.counterItem}>
                <Text style={styles.counterNumber}>{totalLikes}</Text>
                <Text style={styles.counterLabel}>Likes</Text>
              </View>

              <View style={styles.counterDivider} />

              <View style={styles.counterItem}>
                <Text style={styles.counterNumber}>{totalDislikes}</Text>
                <Text style={styles.counterLabel}>Dislikes</Text>
              </View>

              <View style={styles.counterDivider} />

              <View style={styles.counterItem}>
                <Text style={styles.counterNumber}>{totalVotes}</Text>
                <Text style={styles.counterLabel}>Votos</Text>
              </View>
            </View>

            <FlatList
              data={players}
              keyExtractor={(item) => item.id}
              renderItem={renderPlayer}
              showsVerticalScrollIndicator={false}
              contentContainerStyle={styles.listContent}
            />
          </View>
          <View style={styles.homeBar} />
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#101827",
  },
  outerContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 16,
  },
  phoneFrame: {
    width: 360,
    height: 700,
    borderRadius: 56,
    backgroundColor: "#111827",
    padding: 14,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 22 },
    shadowOpacity: 0.35,
    shadowRadius: 30,
    elevation: 18,
  },
  phoneTop: {
    width: 120,
    height: 6,
    backgroundColor: "#4b5563",
    borderRadius: 999,
    alignSelf: "center",
    marginBottom: 14,
  },
  phoneScreen: {
    flex: 1,
    borderRadius: 40,
    backgroundColor: "#f8fafc",
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: "800",
    color: "#0f172a",
    textAlign: "center",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: "#cbd5e1",
    textAlign: "center",
    marginTop: 6,
    marginBottom: 20,
  },
  counterBox: {
    backgroundColor: "#1e293b",
    borderRadius: 20,
    padding: 18,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
    borderWidth: 1,
    borderColor: "#334155",
  },
  counterItem: {
    flex: 1,
    alignItems: "center",
  },
  counterNumber: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#38bdf8",
  },
  counterLabel: {
    fontSize: 13,
    color: "#cbd5e1",
    marginTop: 4,
  },
  counterDivider: {
    width: 1,
    height: 42,
    backgroundColor: "#475569",
  },
  listContent: {
    paddingBottom: 20,
  },
  card: {
    backgroundColor: "white",
    borderRadius: 20,
    padding: 18,
    marginBottom: 14,
  },
  playerInfo: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
  },
  playerEmoji: {
    fontSize: 34,
    marginRight: 14,
  },
  playerName: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#0f172a",
  },
  playerVotes: {
    color: "#64748b",
    marginTop: 4,
    fontSize: 14,
  },
  buttonsContainer: {
    flexDirection: "row",
    gap: 12,
  },
  button: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 14,
    alignItems: "center",
  },
  likeButton: {
    backgroundColor: "#22c55e",
  },
  dislikeButton: {
    backgroundColor: "#ef4444",
  },
  buttonPressed: {
    opacity: 0.7,
    transform: [{ scale: 0.96 }],
  },
  buttonText: {
    color: "white",
    fontWeight: "bold",
    fontSize: 16,
  },
  homeBar: {
    width: 80,
    height: 6,
    backgroundColor: "rgba(255,255,255,0.25)",
    borderRadius: 999,
    alignSelf: "center",
    marginTop: 12,
  },
});