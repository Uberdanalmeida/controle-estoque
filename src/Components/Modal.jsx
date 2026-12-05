import { useState } from "react";

export default function Modal({ fecharModal, onCadastrar }) {
  const [nome, setNome] = useState("");
  const [desc, setDesc] = useState("");
  const [qtd, setQtd] = useState("");
  const [preco, setPreco] = useState("");
  const [cat, setCat] = useState("");
  const [erro, setErro] = useState("");
  const [salvando, setSalvando] = useState(false);

  function formatarMoeda(valor) {
    valor = valor.replace(/\D/g, ""); // remove tudo que não é número
    valor = (Number(valor) / 100).toFixed(2) + "";
    valor = valor.replace(".", ",");
    valor = valor.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
    return valor;
  }

  function handlePreco(e) {
    const valorFormatado = formatarMoeda(e.target.value);
    setPreco(valorFormatado);
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErro("");

    const quantidade = Number(qtd);
    const precoNumerico = Number(preco.replace(/\./g, "").replace(",", "."));
    if (
      !nome.trim() ||
      !qtd.trim() ||
      !Number.isInteger(quantidade) ||
      quantidade < 0 ||
      !preco.trim() ||
      !Number.isFinite(precoNumerico) ||
      precoNumerico < 0
    ) {
      setErro("Informe nome, quantidade inteira e preço válido.");
      return;
    }

    if (typeof onCadastrar !== "function") {
      setErro("Não foi possível iniciar o cadastro. Recarregue a página.");
      return;
    }

    const novoProduto = {
      produto: nome.trim(),
      descricao: desc,
      quantidade,
      preco: precoNumerico,
      categoria: cat,
    };

    setSalvando(true);
    try {
      const mensagemErro = await onCadastrar(novoProduto);
      if (mensagemErro) setErro(`Não foi possível adicionar: ${mensagemErro}`);
    } catch (error) {
      setErro(
        `Não foi possível adicionar: ${
          error instanceof Error ? error.message : "erro inesperado."
        }`,
      );
    } finally {
      setSalvando(false);
    }
  };

  return (
    <div className="overlay">
      <div className="novoProduto">
        <form onSubmit={handleSubmit}>
          <div className="modal-header">
            <h2>Novo Produto</h2>
            <button
              className="fechar"
              type="button"
              onClick={fecharModal}
              disabled={salvando}
            >
              ×
            </button>
          </div>

          <span>
            Nome do Produto *
            <p>
              <input
                type="text"
                name=""
                value={nome}
                onChange={(e) => setNome(e.target.value)}
                required
                id="ExInput"
                placeholder="Ex: Notebook Dell"
              />
            </p>
          </span>

          <span>
            Descrição
            <p>
              <input
                type="text"
                name=""
                value={desc}
                onChange={(e) => setDesc(e.target.value)}
                id="ExInput"
                placeholder="Descrição do Produto"
              />
            </p>
          </span>

          <div className="quantidadePreco">
            <span className="quanPre">
              Quantidade *
              <p>
                <input
                  type="number"
                  name=""
                  value={qtd}
                  onChange={(e) => setQtd(e.target.value)}
                  min="0"
                  step="1"
                  required
                  id="ExInput"
                  placeholder="0"
                />
              </p>
            </span>

            <span className="quanPre">
              Preço(R$) *
              <p>
                <input
                  type="text"
                  inputMode="decimal"
                  name=""
                  value={preco}
                  onChange={handlePreco}
                  required
                  id="ExInput"
                  placeholder="0,00"
                />
              </p>
            </span>
          </div>

          <span>
            Categoria
            <p>
              <input
                type="text"
                name=""
                value={cat}
                onChange={(e) => setCat(e.target.value)}
                id="ExInput"
                placeholder="Ex: Eletrônicos"
              />
            </p>
          </span>

          <div className="CancelaAdicionar">
            {erro && (
              <p className="erro-formulario" role="alert">
                {erro}
              </p>
            )}
            <input
              className="AdiCancel"
              type="button"
              value="Cancelar"
              onClick={fecharModal}
              disabled={salvando}
            />

            <input
              className="AdiCancel"
              id="botao-azul"
              type="submit"
              value={salvando ? "Salvando..." : "Adicionar"}
              disabled={salvando}
            />
          </div>
        </form>
      </div>
    </div>
  );
}
