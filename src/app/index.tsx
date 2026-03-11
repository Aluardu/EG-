import React from "react";
import { View, Alert, StyleSheet } from "react-native";

import Botao from "../components/Botao";
import Header from "../components/Header";
import Footer from "../components/Footer";

export default function index() {
  return (
    <View style={styles.container}>
      <Header />

      <View style={styles.content}>
        <Botao
          titulo="Clique aqui"
          onPress={() => Alert.alert("Botão clicado")}
        />

        <Botao
          titulo="Outro botão"
          onPress={() => Alert.alert("Segundo botão")}
        />
      </View>

      <Footer />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});