import React, { useState } from "react";
import {ScrollView, StyleSheet, Text, TextInput,TouchableOpacity, Image} from "react-native";

import api from "./api";

export default function Home({ abrirDetalhes }) {

  const [pesquisa, setPesquisa] = useState("");
  const [livros, setLivros] = useState([]);

  async function buscarLivros() {

    if (pesquisa == "") return;

    try {
      const resposta = await api.get("/search.json?q=" + pesquisa);
      setLivros(resposta.data.docs);
    } catch {
      setLivros([]);
    }

  }

  return (

    <ScrollView style={styles.tela}>

      <Text style={styles.titulo}>Loja de Livros</Text>

      <TextInput
        style={styles.input}
        placeholder="Digite o nome do livro"
        value={pesquisa}
        onChangeText={setPesquisa}
      />

      <TouchableOpacity
        style={styles.botao}
        onPress={buscarLivros}
      >
        <Text style={styles.textoBotao}>Buscar</Text>
      </TouchableOpacity>

      {livros.map((item, indice) => {

        let imagem = "https://via.placeholder.com/80x120";

        if (item.cover_i) {
          imagem = "https://covers.openlibrary.org/b/id/" + item.cover_i + "-M.jpg";
        }

        return (

          <TouchableOpacity
            key={indice}
            style={styles.card}
            onPress={() => abrirDetalhes(item)}
          >

            <Image
              source={{ uri: imagem }}
              style={styles.imagem}
            />

            <Text style={styles.nome}>
              {item.title}
            </Text>

            <Text style={styles.autor}>
              {item.author_name ? item.author_name[0] : "Autor desconhecido"}
            </Text>

          </TouchableOpacity>

        );

      })}

    </ScrollView>

  );

}

const styles = StyleSheet.create({

  tela: {
    flex: 1,
    backgroundColor: "#F2F2F2"
  },

  titulo: {
    fontSize: 28,
    fontWeight: "bold",
    margin: 20
  },

  input: {
    width: 320,
    height: 45,
    borderWidth: 1,
    borderRadius: 5,
    paddingLeft: 10
  },

  botao: {
    width: 120,
    height: 40,
    backgroundColor: "#2E86DE",
    marginTop: 15,
    marginLeft: 100,
    borderRadius: 5,
    justifyContent: "center",
    alignItems: "center"
  },

  textoBotao: {
    color: "#FFF",
    fontSize: 18
  },

  card: {
    width: 320,
    backgroundColor: "#FFF",
    borderRadius: 10,
    marginTop: 20,
    marginLeft: 20,
    padding: 10
  },

  imagem: {
    width: 80,
    height: 120
  },

  nome: {
    fontSize: 18,
    fontWeight: "bold",
    marginLeft: 95,
    marginTop: -120
  },

  autor: {
    fontSize: 16,
    marginLeft: 95,
    marginTop: 10
  }

});