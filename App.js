import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Button,
  TouchableHighlight,
  Pressable,
  StatusBar,
} from "react-native";

export default function App() {
  const [saludo, setSaludo] = useState("¡Bienvenido a tu app!");
  const [contador, setContador] = useState(0);

  const saludar = () => {
    setSaludo("¡Hola! Gracias por usar la app.");
  };

  const generarSaludo = () => {
    setSaludo("¡Que tengas un excelente día!");
  };

  const handleCounter = () => {
    setContador((prev) => prev + 1);
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      <View style={styles.phone}>
        <View style={styles.notch} />

        <View style={styles.screen}>
          <Text style={styles.title}>Mi App</Text>

          <Text style={styles.message}>{saludo}</Text>
          <Text style={styles.counterText}>Contador: {contador}</Text>

          <View style={styles.buttonContainer}>
            <Button
              title="Saludar"
              color="#4f628e"
              onPress={saludar}
            />
          </View>

          <TouchableHighlight
            style={[styles.touchButton, styles.highlightButton]}
            underlayColor="#3d4f78"
            onPress={generarSaludo}
          >
            <Text style={styles.touchButtonText}>Generar saludo</Text>
          </TouchableHighlight>

          <Pressable
            style={[styles.touchButton, styles.counterButton]}
            onPress={handleCounter}
          >
            <Text style={styles.touchButtonText}>Contar</Text>
          </Pressable>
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
    marginBottom: 20,
  },
  message: {
    fontSize: 18,
    color: "#555555",
    textAlign: "center",
    marginBottom: 36,
    lineHeight: 26,
  },
  buttonContainer: {
    width: "100%",
    marginBottom: 18,
    borderRadius: 12,
    overflow: "hidden",
  },
  highlightButton: {
    backgroundColor: "#5b73b8",
    marginBottom: 14,
  },
  counterButton: {
    backgroundColor: "#2d8f4f",
    marginTop: 14,
  },
  touchButton: {
    width: "100%",
    backgroundColor: "#060268",
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
  },
  counterText: {
    fontSize: 16,
    color: "#333333",
    marginBottom: 18,
  },
  touchButtonText: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "600",
  },
});