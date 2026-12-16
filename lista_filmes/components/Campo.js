import { View, Text, TextInput,StyleSheet } from "react-native";

export default function Campo({ rotulo, valor, aoMudar, placeholder }) {
    return (
        <View style={estilos.campo}>
            <Text style={estilos.rotulo}>{rotulo}</Text>
            <TextInput
                style={styles.input}
                value={valor}
                onChangeText={aoMudar}
                placeholder={placeholder}
                placementTextColor="#888"
            />
        </View>
    )
}
    )
}