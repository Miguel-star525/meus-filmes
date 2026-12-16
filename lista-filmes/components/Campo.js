import { View, Text, TextInput, StyleSheet } from "react-native";

export default function Campo({ rotulo, valor, aoMudar, placeholder }) {
    return (
        <View style={styles.campo}>
            <Text style={styles.rotulo}>{rotulo}</Text>
            <TextInput
            style={styles.input}
            value={valor}
            onChangeText={aoMudar}
            placeholder={placeholder}
            placeholderTextColor="#888"
            />
        </View>
    )
}


const styles = StyleSheet.create({
    campo: { marginBottom: 12 },
    rotulo: { color: "#fff", marginBottom: 4, fontWeight: "600" },
    input: {
        backgroundColor: "#2a2a3d",
        color: "#fff",
        borderRadius: 8,
        padding: 10,
    },
});
