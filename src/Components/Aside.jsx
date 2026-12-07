import { useState } from "react";
import { CiSearch } from "react-icons/ci";

export default function Aside({ setBusca }) {
  const [termoBusca, setTermoBusca] = useState("");

  return (
    <form
      className="input-busca"
      onSubmit={(e) => {
        e.preventDefault();
        setBusca(termoBusca.trim());
      }}
    >
      <input
        className="busca-admin"
        type="search"
        aria-label="Buscar produtos"
        placeholder="Buscar produtos..."
        value={termoBusca}
        onChange={(e) => setTermoBusca(e.target.value)}
      />
      <button className="botao-busca" type="submit" aria-label="Buscar">
        <CiSearch className="icone-busca" />
      </button>
    </form>
  );
}
