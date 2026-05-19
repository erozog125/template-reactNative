import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  StatusBar,
} from "react-native";

export default function App() {
  const [name, setName] = useState("Usuario nuevo");

  const greeting = name ? `Bienvenido a mi app, ${name}` : "Bienvenido a mi app";

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      <View style={styles.phone}>
        <View style={styles.notch} />

        <View style={styles.screen}>
          <Text style={styles.title}>{greeting}</Text>

          <TextInput
            style={styles.input}
            placeholder="Escribe tu nombre"
            placeholderTextColor="#999"
            value={name}
            onChangeText={setName}
          />

          <Text style={styles.helpText}>
            Escribe el nombre y el saludo se actualiza en tiempo real.
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#e5e5e5",
    alignItems: "center",
    justifyContent: "center",
  },
  phone: {
    width: 300,
    height: 590,
    backgroundColor: "#4f628e",
    borderRadius: 42,
    padding: 14,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.25,
    shadowRadius: 12,
    elevation: 8,
  },
  notch: {
    width: 90,
    height: 22,
    backgroundColor: "#ffffff",
    borderRadius: 14,
    alignSelf: "center",
    marginBottom: 12,
  },
  screen: {
    flex: 1,
    backgroundColor: "#ffffff",
    borderRadius: 30,
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: "700",
    color: "#4f628e",
    textAlign: "center",
    marginBottom: 24,
  },
  input: {
    width: "100%",
    height: 50,
    borderColor: "#ccc",
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 16,
    fontSize: 16,
    backgroundColor: "#f7f7f7",
    color: "#333",
  },
  helpText: {
    marginTop: 16,
    color: "#666",
    fontSize: 14,
    textAlign: "center",
  },
});