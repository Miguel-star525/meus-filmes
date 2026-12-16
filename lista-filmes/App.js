import { useState } from "react";
import {
  View, Text, Image, ScrollView, Switch, Alert,
  FlatList, Modal, Pressable, StyleSheet,
} from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import Campo from "./components/Campo";
import Botao from "./components/Botao";

const DESTAQUES = [
  "https://image.tmdb.org/t/p/w500/yQvGrMoipbRoddT0ZR8tPoR7NfX.jpg",
  "https://www.themoviedb.org/t/p/w1280/s2A0cWaNVhF1K7CWPFrdTasWirH.jpg",
  "https://www.themoviedb.org/t/p/w1280/tlvsNCwWEIgwAM23aNzTmMIcPEZ.jpg",
  "https://www.themoviedb.org/t/p/w1280/hhoKhsyJ3hFaxEm5pMdZRiTu2lJ.jpg",
  "https://www.themoviedb.org/t/p/w1280/bMOKAjTU1TNUjRSF7icldbii06u.jpg",
];

export default function App() {
  const [titulo, setTitulo] = useState("");
  const [genero, setGenero] = useState("");
  const [visto, setVisto] = useState(false);
  const [filmes, setFilmes] = useState([]);
  const [selecionado, setSelecionado] = useState(null);

  function cadastrar() {
    if (titulo.trim() === "" || genero.trim() === "") {
      Alert.alert("Atenção", "Preencha o título e o gênero.");
      return;
    }

    const novoFilme = {
      id: Date.now().toString(),
      titulo: titulo.trim(),
      genero: genero.trim(),
      visto: visto,
    };

    setFilmes([...filmes, novoFilme]);
    setTitulo("");
    setGenero("");
    setVisto(false);
  }

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.tela}>
        <Text style={styles.nomeApp}>🎬 Minha lista de filmes</Text>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.galeria}
        >
          {DESTAQUES.map((url) => (
            <Image key={url} source={{ uri: url }} style={styles.poster} />
          ))}
        </ScrollView>

        <View style={styles.formulario}>
          <Campo
            rotulo="Título"
            valor={titulo}
            aoMudar={setTitulo}
            placeholder="Ex.: Interestelar"
          />
          <Campo
            rotulo="Gênero"
            valor={genero}
            aoMudar={setGenero}
            placeholder="Ex.: Ficção científica"
          />
          <View style={styles.linhaSwitch}>
            <Text style={styles.rotuloSwitch}>Já assisti</Text>
            <Switch value={visto} onValueChange={setVisto} />
          </View>
          <Botao texto="Cadastrar" aoPressionar={cadastrar} />
        </View>

        <Text style={styles.total}>Total de filmes: {filmes.length}</Text>

        <FlatList
          data={filmes}
          keyExtractor={(item) => item.id}
          ListEmptyComponent={
            <Text style={styles.vazio}>Nenhum filme cadastrado ainda.</Text>
          }
          renderItem={({ item }) => (
            <Pressable style={styles.item} onPress={() => setSelecionado(item)}>
              <Text style={styles.itemTitulo}>{item.titulo}</Text>
            </Pressable>
          )}
        />

        <Modal
          visible={selecionado !== null}
          animationType="slide"
          transparent
          onRequestClose={() => setSelecionado(null)}
        >
          <View style={styles.fundoModal}>
            <View style={styles.caixaModal}>
              {selecionado && (
                <>
                  <Text style={styles.modalTitulo}>{selecionado.titulo}</Text>
                  <Text style={styles.modalTexto}>
                    Gênero: {selecionado.genero}
                  </Text>
                  <Text style={styles.modalTexto}>
                    Situação: {selecionado.visto ? "Já assisti" : "Quero assistir"}
                  </Text>
                </>
              )}
              <Botao texto="Fechar" aoPressionar={() => setSelecionado(null)} />
            </View>
          </View>
        </Modal>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  tela: { flex: 1, backgroundColor: "#14141f", paddingHorizontal: 16 },
  nomeApp: { color: "#fff", fontSize: 22, fontWeight: "bold", marginVertical: 12 },
  galeria: { flexGrow: 0, marginBottom: 16 },
  poster: { width: 110, height: 160, borderRadius: 8, marginRight: 10 },
  formulario: { marginBottom: 16 },
  linhaSwitch: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  rotuloSwitch: { color: "#fff", fontWeight: "600" },
  total: { color: "#fff", fontWeight: "bold", marginBottom: 8 },
  vazio: { color: "#aaa", textAlign: "center", marginTop: 16 },
  item: {
    backgroundColor: "#2a2a3d",
    padding: 14,
    borderRadius: 8,
    marginBottom: 8,
  },
  itemTitulo: { color: "#fff", fontSize: 16 },
  fundoModal: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.6)",
    justifyContent: "center",
    padding: 24,
  },
  caixaModal: { backgroundColor: "#1f1f2e", borderRadius: 12, padding: 20 },
  modalTitulo: { color: "#fff", fontSize: 20, fontWeight: "bold", marginBottom: 8 },
  modalTexto: { color: "#ddd", marginBottom: 6 },
});