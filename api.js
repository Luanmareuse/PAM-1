import React, { useState } from "react";
import Home from "./Home";
import Detalhes from "./Detalhes";
import Cadastro from "./Cadastro";

export default function App() {
  const [tela, setTela] = useState("cadastro");
  const [livro, setLivro] = useState(null);

function entrar() {
  setTela("home");
}

  function abrirDetalhes(item) {
    setLivro(item);
    setTela("detalhes");
  }

  function voltar() {
    setTela("home");
  }
if (tela == "cadastro") {
  return <Cadastro entrar={entrar} />;
}
  if (tela == "home") {
    return (
      <Home
        abrirDetalhes={abrirDetalhes}
      />
    );
  }

  return (
    <Detalhes
      livro={livro}
      voltar={voltar}
    />
  );
}