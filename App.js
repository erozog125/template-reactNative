import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
  SafeAreaView,
  Alert,
} from "react-native";

export default function App() {
  const [numberOne, setNumberOne] = useState("");
  const [numberTwo, setNumberTwo] = useState("");
  const [result, setResult] = useState("0");
  const [operation, setOperation] = useState("");

  function getNumbers() {
    const first = parseFloat(numberOne);
    const second = parseFloat(numberTwo);

    if (numberOne.trim() === "" || numberTwo.trim() === "") {
      Alert.alert("Campos vacíos", "Debes escribir los dos números");
      return null;
    }

    if (isNaN(first) || isNaN(second)) {
      Alert.alert("Error", "Solo debes escribir valores numéricos");
      return null;
    }

    return { first, second };
  }

  function add() {
    const values = getNumbers();

    if (values === null) return;

    setResult(values.first + values.second);
    setOperation("Suma");
  }

  function subtract() {
    const values = getNumbers();

    if (values === null) return;

    setResult(values.first - values.second);
    setOperation("Resta");
  }

  function multiply() {
    const values = getNumbers();

    if (values === null) return;

    setResult(values.first * values.second);
    setOperation("Multiplicación");
  }

  function divide() {
    const values = getNumbers();

    if (values === null) return;

    if (values.second === 0) {
      Alert.alert("Error", "No se puede dividir entre cero");
      return;
    }

    setResult(values.first / values.second);
    setOperation("División");
  }

  function clearCalculator() {
    setNumberOne("");
    setNumberTwo("");
    setResult("0");
    setOperation("");
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.background}>
        <View style={styles.phone}>
          <View style={styles.speaker} />

          <Text style={styles.title}>Mini Calculadora</Text>
          <Text style={styles.subtitle}>React Native + Expo</Text>

          <View style={styles.screen}>
            <Text style={styles.operationText}>
              {operation || "Resultado"}
            </Text>

            <Text style={styles.resultText}>{result}</Text>
          </View>

          <View style={styles.inputsContainer}>
            <TextInput
              style={styles.input}
              placeholder="Número 1"
              placeholderTextColor="#94a3b8"
              value={numberOne}
              onChangeText={setNumberOne}
              keyboardType="numeric"
            />

            <TextInput
              style={styles.input}
              placeholder="Número 2"
              placeholderTextColor="#94a3b8"
              value={numberTwo}
              onChangeText={setNumberTwo}
              keyboardType="numeric"
            />
          </View>

          <View style={styles.buttonsGrid}>
            <Pressable
              onPress={add}
              style={({ pressed }) => [
                styles.button,
                styles.operatorButton,
                pressed && styles.buttonPressed,
              ]}
            >
              <Text style={styles.buttonText}>+</Text>
            </Pressable>

            <Pressable
              onPress={subtract}
              style={({ pressed }) => [
                styles.button,
                styles.operatorButton,
                pressed && styles.buttonPressed,
              ]}
            >
              <Text style={styles.buttonText}>-</Text>
            </Pressable>

            <Pressable
              onPress={multiply}
              style={({ pressed }) => [
                styles.button,
                styles.operatorButton,
                pressed && styles.buttonPressed,
              ]}
            >
              <Text style={styles.buttonText}>×</Text>
            </Pressable>

            <Pressable
              onPress={divide}
              style={({ pressed }) => [
                styles.button,
                styles.operatorButton,
                pressed && styles.buttonPressed,
              ]}
            >
              <Text style={styles.buttonText}>÷</Text>
            </Pressable>
          </View>

          <Pressable
            onPress={clearCalculator}
            style={({ pressed }) => [
              styles.clearButton,
              pressed && styles.buttonPressed,
            ]}
          >
            <Text style={styles.clearButtonText}>Limpiar</Text>
          </Pressable>

          <Text style={styles.helpText}>
            Escribe dos números y selecciona una operación
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#020617",
  },
  background: {
    flex: 1,
    backgroundColor: "#020617",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  phone: {
    width: "100%",
    maxWidth: 380,
    minHeight: 680,
    backgroundColor: "#0f172a",
    borderRadius: 42,
    padding: 22,
    borderWidth: 8,
    borderColor: "#1e293b",
    shadowColor: "#000",
    shadowOpacity: 0.4,
    shadowRadius: 20,
    elevation: 10,
  },
  speaker: {
    width: 90,
    height: 8,
    backgroundColor: "#334155",
    borderRadius: 20,
    alignSelf: "center",
    marginBottom: 28,
  },
  title: {
    color: "white",
    fontSize: 30,
    fontWeight: "bold",
    textAlign: "center",
  },
  subtitle: {
    color: "#94a3b8",
    textAlign: "center",
    marginTop: 6,
    marginBottom: 22,
  },
  screen: {
    backgroundColor: "#020617",
    borderRadius: 24,
    padding: 22,
    marginBottom: 22,
    borderWidth: 1,
    borderColor: "#334155",
  },
  operationText: {
    color: "#38bdf8",
    fontSize: 16,
    marginBottom: 10,
  },
  resultText: {
    color: "white",
    fontSize: 42,
    fontWeight: "bold",
    textAlign: "right",
  },
  inputsContainer: {
    gap: 14,
    marginBottom: 22,
  },
  input: {
    backgroundColor: "white",
    color: "#0f172a",
    fontSize: 20,
    borderRadius: 18,
    paddingHorizontal: 18,
    paddingVertical: 14,
    fontWeight: "600",
  },
  buttonsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 14,
    marginBottom: 18,
  },
  button: {
    width: "47%",
    height: 78,
    borderRadius: 24,
    justifyContent: "center",
    alignItems: "center",
  },
  operatorButton: {
    backgroundColor: "#2563eb",
  },
  buttonPressed: {
    opacity: 0.7,
    transform: [{ scale: 0.95 }],
  },
  buttonText: {
    color: "white",
    fontSize: 36,
    fontWeight: "bold",
  },
  clearButton: {
    backgroundColor: "#ef4444",
    paddingVertical: 16,
    borderRadius: 20,
    alignItems: "center",
    marginBottom: 18,
  },
  clearButtonText: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
  },
  helpText: {
    color: "#94a3b8",
    textAlign: "center",
    fontSize: 14,
  },
});