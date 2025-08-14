import React, { useState } from 'react';
import axios from 'axios';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom'; // Importando o useNavigate

const DadosVeiculo = () => {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const navigate = useNavigate(); // Hook para navegação

  const [vimg, setImg] = useState('');
  const [vpreco, setPreco] = useState('');

  const onSubmit = async (data) => {
    try {
      // Verificando se a quilometragem é um número
      if (isNaN(data.quilometragem)) {
        alert("Quilometragem deve ser um número.");
        return;
      }

      // Verificando se o preço é um número
      if (isNaN(vpreco)) {
        alert("Preço deve ser um número válido.");
        return;
      }

      // Preparando os dados para o envio
      const formData = new FormData();
      formData.append('marca', data.marca);
      formData.append('modelo', data.modelo);
      formData.append('anoModelo', data.anoModelo);
      formData.append('anoFabricacao', data.anoFabricacao);
      formData.append('versao', data.versao);
      formData.append('cor', data.cor);
      formData.append('quilometragem', data.quilometragem);
      formData.append('preco', vpreco); // Preço do veículo
      formData.append('imagem', vimg); // Imagem do veículo

      // Verificando os dados antes de enviar
      console.log("Dados a serem enviados:", formData);

      // Enviar os dados para o backend
      const response = await axios.post("http://localhost:3001/veiculos", formData, {
     // const response = await axios.post("http://localhost:8080/veiculos", formData, {
        headers: {
          'Content-Type': 'multipart/form-data', // Tipo de conteúdo para envio de arquivos
        },
      });

      console.log(response.data);
      alert('Dados do veículo enviados com sucesso!');
      
      // Redireciona para a página de Veículos após o cadastro
      navigate('/veiculos');  // Redirecionando para a página "Veiculos"
    } catch (error) {
      console.error("Erro ao cadastrar veículo:", error);
      alert('Ocorreu um erro ao enviar os dados do veículo. Tente novamente.');
    }
  };

  return (
    <div className="app-container">
      <div className="main-content">
        <h2>Preencha os dados do veículo</h2>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="form-container">
        <div className="form-group">
          <label htmlFor="marca">Marca</label>
          <select
            id="marca"
            {...register('marca', { required: "Marca é obrigatória" })}
            className="form-input"
          >
            <option value="">Selecione a Marca</option>
            <option value="FIAT">FIAT</option>
            <option value="VOLKSWAGEN">VOLKSWAGEN</option>
            <option value="HONDA">HONDA</option>
            <option value="HYUNDAI">HYUNDAI</option>
            <option value="TOYOTA">TOYOTA</option>
            <option value="RENAULT">RENAULT</option>
            <option value="NISSAN">NISSAN</option>
            <option value="CHEVROLET">CHEVROLET</option>
            <option value="JEEP">JEEP</option>
            <option value="BMW">BMW</option>
          </select>
          {errors.marca && <span className="error">{errors.marca.message}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="modelo">Modelo</label>
          <input
            type="text"
            id="modelo"
            {...register('modelo', { required: "Modelo é obrigatório" })}
            className="form-input"
            placeholder="Informe o Modelo"
          />
          {errors.modelo && <span className="error">{errors.modelo.message}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="anoModelo">Ano do Modelo</label>
          <select
            id="anoModelo"
            {...register('anoModelo', { required: "Ano do Modelo é obrigatório" })}
            className="form-input"
          >
            <option value="">Selecione o Ano</option>
            {Array.from({ length: 36 }, (_, i) => 1990 + i).map((ano) => (
              <option key={ano} value={ano}>{ano}</option>
            ))}
          </select>
          {errors.anoModelo && <span className="error">{errors.anoModelo.message}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="anoFabricacao">Ano de Fabricação</label>
          <select
            id="anoFabricacao"
            {...register('anoFabricacao', { required: "Ano de Fabricação é obrigatório" })}
            className="form-input"
          >
            <option value="">Selecione o Ano</option>
            {Array.from({ length: 36 }, (_, i) => 1990 + i).map((ano) => (
              <option key={ano} value={ano}>{ano}</option>
            ))}
          </select>
          {errors.anoFabricacao && <span className="error">{errors.anoFabricacao.message}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="versao">Versão</label>
          <input
            type="text"
            id="versao"
            {...register('versao', { required: "Versão é obrigatória" })}
            className="form-input"
            placeholder="Informe a Versão"
          />
          {errors.versao && <span className="error">{errors.versao.message}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="cor">Cor do Carro</label>
          <select
            id="cor"
            {...register('cor', { required: "Cor é obrigatória" })}
            className="form-input"
          >
            <option value="">Selecione a Cor</option>
            {["preto", "branco", "prata", "cinza", "vermelho", "azul", "verde", "amarelo", "laranja", "marrom", "bege", "dourado", "rosa", "roxo"]
              .map(cor => <option key={cor} value={cor}>{cor.charAt(0).toUpperCase() + cor.slice(1)}</option>)}
          </select>
          {errors.cor && <span className="error">{errors.cor.message}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="quilometragem">Quilometragem</label>
          <input
            type="text"
            id="quilometragem"
            {...register('quilometragem', { required: "Quilometragem é obrigatória" })}
            className="form-input"
            placeholder="Informe a quilometragem"
          />
          {errors.quilometragem && <span className="error">{errors.quilometragem.message}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="preco">Preço</label>
          <input
            type="text"
            id="preco"
            value={vpreco}
            onChange={(e) => setPreco(e.target.value)}
            className="form-input"
            placeholder="Informe o preço do veículo"
          />
        </div>

        <div className="form-group">
          <label htmlFor="imagemProduto">Imagem do Produto</label>
          <input
            type="file"
            accept="image/*"
            onChange={(e) => {
              const file = e.target.files[0];
              const reader = new FileReader();
              reader.onloadend = () => {
                setImg(reader.result); // Salva a imagem em base64
              };
              if (file) {
                reader.readAsDataURL(file);
              }
            }}
            className="form-input"
          />
        </div>

        <div className="form-group">
          <button type="submit" className="botao">Cadastrar Veículo</button>
        </div>
      </form>
    </div>
  );
};

export default DadosVeiculo;
