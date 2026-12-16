import { Pressable, Text, StyleSheet } from "react-native";

export default function Botao({ texto, aoPressionar }) {
  return (
    <Pressable
      onPress={aoPressionar}
      style={({ pressed }) => [styles.botao, pressed && styles.pressionado]}
    >
      <Text style={styles.texto}>{texto}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  botao: {
    backgroundColor: "#e50914",
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
  },
  pressionado: { opacity: 0.7 },
  texto: { color: "#fff", fontWeight: "bold" },
});