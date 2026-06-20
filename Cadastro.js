import React from "react";
import {View, Text, Image, TouchableOpacity, StyleSheet} from "react-native";

export default function Detalhes({ livro, voltar }) {

  let imagem = "https://via.placeholder.com/150x220";

  if (livro.cover_i) {
    imagem =
      "https://covers.openlibrary.org/b/id/" + livro.cover_i + "-L.jpg";
  }

  return (
    <View style={styles.tela}>

      <Image
        source={{ uri: imagem }}
        style={styles.imagem}
      />

      <Text style={styles.titulo}>
        {livro.title}
      </Text>

      <Text style={styles.texto}>
        Autor: {livro.author_name ? livro.author_name[0] : "Desconhecido"}
      </Text>

      <Text style={styles.texto}>
        Ano: {livro.first_publish_year}
      </Text>

      <TouchableOpacity
        style={styles.botao}
        onPress={voltar}
      >
        <Text style={styles.textoBotao}>
          Voltar
        </Text>
      </TouchableOpacity>

    </View>
  );

}

const styles = StyleSheet.create({

  tela: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 20
  },

  imagem: {
    width: 150,
    height: 220,
    marginBottom: 20
  },

  titulo: {
    fontSize: 22,
    fontWeight: "bold",
    textAlign: "center"
  },

  texto: {
    fontSize: 18,
    marginTop: 10
  },

  botao: {
    backgroundColor: "#2E86DE",
    padding: 10,
    marginTop: 20,
    borderRadius: 5
  },

  textoBotao: {
    color: "#FFF",
    fontSize: 18
  }

});