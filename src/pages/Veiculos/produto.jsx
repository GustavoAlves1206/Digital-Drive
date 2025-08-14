// Instalações necessárias:
// npm install react-hook-form axios json-server
// npm install -g json-server

// Comandos para rodar:
// npx json-server --watch db.json --port 3001
// npm run dev

import React, { useState, useEffect } from "react";
import axios from "axios";

const Produto = () => {
  const [editandoId, setEditandoId] = useState(null);
  const [usuarios, setUsuarios] = useState([]);

  const [vnome, setNome] = useState("");
  const [vversao, setVersao] = useState("");
  const [vdesc, setDesc] = useState("");
  const [vquilometragem, setQuilometragem] = useState("");
  const [vmodelo, setModelo] = useState("");
  const [vmarca, setMarca] = useState("");
  const [vcor, setCor] = useState("");
  const [vpreco, setPreco] = useState("");
  const [vimg, setImg] = useState("");

  useEffect(() => {
    buscarProdutos();
  }, []);

  const buscarProdutos = async () => {
    try {
      const res = await axios.get("http://localhost:3001/veiculos");
      setUsuarios(res.data);
    } catch (err) {
      console.error("Erro ao buscar produtos:", err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const produto = {
      nome: vnome,
      descricao: vdesc,
      versao: vversao,
      quilometragem: vquilometragem,
      modelo: vmodelo,
      marca: vmarca,
      cor: vcor,
      precovenda: vpreco,
      imagem: vimg,
    };

    try {
      if (editandoId) {
        await axios.put(`http://localhost:3001/veiculos/${editandoId}`, produto);
        alert("Produto atualizado com sucesso!");
        setEditandoId(null);
      } else {
        await axios.post("http://localhost:3001/veiculos", produto);
        alert("Produto cadastrado com sucesso!");
      }

      limparCampos();
      buscarProdutos();
    } catch (error) {
      console.error("Erro ao salvar produto:", error);
      alert("Erro ao salvar o produto.");
    }
  };

  const limparCampos = () => {
    setNome("");
    setVersao("");
    setDesc("");
    setQuilometragem("");
    setModelo("");
    setMarca("");
    setCor("");
    setPreco("");
    setImg("");
  };

  const handleEdit = (produto) => {
    setEditandoId(produto.id);
    setNome(produto.nome);
    setDesc(produto.descricao);
    setVersao(produto.versao);
    setQuilometragem(produto.quilometragem);
    setModelo(produto.modelo);
    setMarca(produto.marca);
    setCor(produto.cor);
    setPreco(produto.precovenda);
    setImg(produto.imagem);
  };

  const handleDelete = async (id) => {
    if (window.confirm("Deseja realmente deletar este produto?")) {
      try {
        await axios.delete(`http://localhost:3001/veiculos/${id}`);
        buscarProdutos();
      } catch (error) {
        console.error("Erro ao deletar produto:", error);
      }
    }
  };

  return (
    <div>
      <div className="app-container">
        <div className="main-content">
          <h2>{editandoId ? "Editar Produto" : "Cadastro de Produto"}</h2>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Nome do Produto</label>
            <input
              type="text"
              placeholder="Nome do Produto"
              required
              value={vnome}
              onChange={(e) => setNome(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Descrição</label>
            <input
              type="text"
              placeholder="Descrição do Produto"
              value={vdesc}
              onChange={(e) => setDesc(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Versão</label>
            <input
              type="text"
              placeholder="Versão"
              value={vversao}
              onChange={(e) => setVersao(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Quilometragem</label>
            <input
              type="text"
              placeholder="Quilometragem"
              required
              value={vquilometragem}
              onChange={(e) => setQuilometragem(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Modelo</label>
            <input
              type="text"
              placeholder="Modelo"
              required
              value={vmodelo}
              onChange={(e) => setModelo(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Marca</label>
            <input
              type="text"
              placeholder="Marca"
              required
              value={vmarca}
              onChange={(e) => setMarca(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Cor</label>
            <input
              type="text"
              placeholder="Cor"
              required
              value={vcor}
              onChange={(e) => setCor(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Preço</label>
            <input
              type="text"
              placeholder="Preço de Venda"
              value={vpreco}
              onChange={(e) => setPreco(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Imagem</label>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => {
                const file = e.target.files[0];
                const reader = new FileReader();
                reader.onloadend = () => {
                  setImg(reader.result);
                };
                if (file) {
                  reader.readAsDataURL(file);
                }
              }}
            />
            {vimg && (
              <img
                src={vimg}
                alt="Pré-visualização"
                style={{ width: "150px", marginTop: "10px" }}
              />
            )}
          </div>

          <div className="form-group">
            <button type="submit" className="botao">
              {editandoId ? "Atualizar Produto" : "Cadastrar Produto"}
            </button>

            {editandoId && (
              <button
                type="button"
                onClick={() => {
                  limparCampos();
                  setEditandoId(null);
                }}
                style={{
                  marginLeft: "10px",
                  backgroundColor: "#888",
                  color: "#fff",
                  padding: "8px 16px",
                  border: "none",
                  cursor: "pointer",
                }}
              >
                Cancelar Edição
              </button>
            )}
          </div>
        </form>
      </div>

      <div className="app-container">
        <div className="main-content">
          <h2>Produtos Cadastrados</h2>
        </div>

        <ul>
          {usuarios.map((veiculo) => (
            <li key={veiculo.id}>
              <strong>{veiculo.nome}</strong> - {veiculo.descricao} -{" "}
              {veiculo.marca} {veiculo.modelo} ({veiculo.versao}) -{" "}
              {veiculo.cor} - {veiculo.quilometragem} km - R${" "}
              {veiculo.precovenda}
              <br />
              {veiculo.imagem && (
                <img
                  src={veiculo.imagem}
                  alt={veiculo.nome}
                  width="100"
                  height="100"
                  style={{ marginTop: "10px" }}
                />
              )}
              <div className="botoes-card" style={{ marginTop: "10px" }}>
                <button onClick={() => handleEdit(veiculo)}>Editar</button>
                <button onClick={() => handleDelete(veiculo.id)}>Deletar</button>
              </div>
              <hr />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Produto;
