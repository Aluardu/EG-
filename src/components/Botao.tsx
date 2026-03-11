import React from "react";
import { TouchableOpacity, Text, StyleSheet } from "react-native";

type BotaoProps = {
  titulo: string;
  onPress: () => void;
};

export default function Botao({ titulo, onPress }: BotaoProps) {
  return (
    <TouchableOpacity style={styles.botao} onPress={onPress}>
      <Text style={styles.texto}>{titulo}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  botao: {
    backgroundColor: "#03dac6",
    padding: 15,
    borderRadius: 8,
    alignItems: "center",
  },
  texto: {
    fontSize: 16,
    fontWeight: "bold",
  },
});