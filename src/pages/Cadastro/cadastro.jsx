import React from 'react';
import { useForm } from 'react-hook-form';
import axios from 'axios';

const Cadastro = () => {
  const { register, handleSubmit, formState: { errors }, watch } = useForm();

  const onSubmit = async (data) => {
    try {
      const response = await axios.post('http://localhost:3001/usuarios', data);
      console.log('Usuário cadastrado:', response.data);
      alert('Cadastro realizado com sucesso!');
    } catch (error) {
      console.error('Erro ao cadastrar usuário:', error);
      alert('Erro ao cadastrar. Tente novamente.');
    }
  };

  const senha = watch('senha');

  return (
    <div className="app-container">
      <div className="main-content">
        <h2>Cadastre-se na Digital Drive</h2>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="form-container">
        <div className="form-group">
          <label htmlFor="nome">Nome completo</label>
          <input
            type="text"
            id="nome"
            placeholder="Nome completo"
            {...register("nome", { required: "Nome completo é obrigatório" })}
            className="form-input"
          />
          {errors.nome && <span className="error">{errors.nome.message}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="email">E-mail</label>
          <input
            type="email"
            id="email"
            placeholder="exemplo@email.com"
            {...register("email", { required: "Email é obrigatório" })}
            className="form-input"
          />
          {errors.email && <span className="error">{errors.email.message}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="cpf">CPF</label>
          <input
            type="text"
            id="cpf"
            placeholder="CPF"
            {...register("cpf", { required: "CPF é obrigatório" })}
            className="form-input"
          />
          {errors.cpf && <span className="error">{errors.cpf.message}</span>}
        </div>



        <div className="form-group">
          <label htmlFor="senha">Senha</label>
          <input
            type="password"
            id="senha"
            placeholder="Digite sua senha"
            {...register("senha", { required: "Senha é obrigatória", minLength: { value: 6, message: "Senha deve ter no mínimo 6 caracteres" } })}
            className="form-input"
          />
          {errors.senha && <span className="error">{errors.senha.message}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="confirmarSenha">Confirmar Senha</label>
          <input
            type="password"
            id="confirmarSenha"
            placeholder="Confirmar sua senha"
            {...register("confirmarSenha", { 
              required: "Confirmação de senha é obrigatória", 
              validate: value => value === senha || "As senhas não coincidem"
            })}
            className="form-input"
          />
          {errors.confirmarSenha && <span className="error">{errors.confirmarSenha.message}</span>}
        </div>

  <div className="form-group">
          <label htmlFor="apelido">Como posso te chamar?</label>
          <input
            type="text"
            id="apelido"
            placeholder="Exemplo: NG."
            {...register("apelido", { required: "Apelido é obrigatório" })}
            className="form-input"
          />
          {errors.apelido && <span className="error">{errors.apelido.message}</span>}
        </div>

        <div className="form-group">
          <button type="submit" className="botao">Cadastrar</button>
        </div>

        <p className="criar-conta-text">
          Já tem uma conta? <a href="/Usuario">Entrar</a>
        </p>
      </form>
    </div>
  );
};

export default Cadastro;
