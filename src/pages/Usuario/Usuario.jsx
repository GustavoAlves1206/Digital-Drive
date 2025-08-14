import React, { useState } from 'react';

const Cadastro = () => {
  const [usuarios, setUsuarios] = useState([]);
  const [editandoId, setEditandoId] = useState(null);

  const [formData, setFormData] = useState({
    nome: '',
    email: '',
    cpf: '',
    senha: '',
    confirmarSenha: '',
    apelido: ''
  });

  const [erros, setErros] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const validarFormulario = () => {
    const novosErros = {};

    if (!formData.nome.trim()) novosErros.nome = 'Nome é obrigatório';
    if (!formData.email.trim()) novosErros.email = 'Email é obrigatório';
    if (!formData.cpf.trim()) novosErros.cpf = 'CPF é obrigatório';
    if (!formData.senha) novosErros.senha = 'Senha é obrigatória';
    else if (formData.senha.length < 6) novosErros.senha = 'Senha deve ter no mínimo 6 caracteres';
    if (formData.confirmarSenha !== formData.senha) novosErros.confirmarSenha = 'As senhas não coincidem';
    if (!formData.apelido.trim()) novosErros.apelido = 'Apelido é obrigatório';

    setErros(novosErros);

    return Object.keys(novosErros).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validarFormulario()) return;

    if (editandoId !== null) {
      // Atualizar usuário
      setUsuarios((prevUsuarios) =>
        prevUsuarios.map((u) =>
          u.id === editandoId ? { ...u, ...formData } : u
        )
      );
      alert('Usuário atualizado com sucesso!');
    } else {
      // Criar novo usuário
      const novoUsuario = {
        id: Date.now(),
        ...formData
      };
      setUsuarios([...usuarios, novoUsuario]);
      alert('Usuário cadastrado com sucesso!');
    }

    limparCampos();
  };

  const limparCampos = () => {
    setFormData({
      nome: '',
      email: '',
      cpf: '',
      senha: '',
      confirmarSenha: '',
      apelido: ''
    });
    setEditandoId(null);
    setErros({});
  };

  const handleDelete = (id) => {
    if (window.confirm("Tem certeza que deseja excluir este usuário?")) {
      setUsuarios(usuarios.filter((u) => u.id !== id));
    }
  };

  const handleEdit = (usuario) => {
    setFormData({
      nome: usuario.nome,
      email: usuario.email,
      cpf: usuario.cpf,
      senha: usuario.senha,
      confirmarSenha: usuario.senha,
      apelido: usuario.apelido
    });
    setEditandoId(usuario.id);
  };

  return (
    <div className="app-container" style={{ padding: '20px', maxWidth: '600px', margin: '0 auto' }}>
      <h2>{editandoId ? "Editar Usuário" : "Cadastre-se na Digital Drive"}</h2>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Nome completo</label>
          <input
            type="text"
            name="nome"
            value={formData.nome}
            onChange={handleChange}
            placeholder="Nome completo"
          />
          {erros.nome && <span className="error">{erros.nome}</span>}
        </div>

        <div className="form-group">
          <label>E-mail</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="exemplo@email.com"
          />
          {erros.email && <span className="error">{erros.email}</span>}
        </div>

        <div className="form-group">
          <label>CPF</label>
          <input
            type="text"
            name="cpf"
            value={formData.cpf}
            onChange={handleChange}
            placeholder="000.000.000-00"
          />
          {erros.cpf && <span className="error">{erros.cpf}</span>}
        </div>

        <div className="form-group">
          <label>Senha</label>
          <input
            type="password"
            name="senha"
            value={formData.senha}
            onChange={handleChange}
            placeholder="Digite sua senha"
          />
          {erros.senha && <span className="error">{erros.senha}</span>}
        </div>

        <div className="form-group">
          <label>Confirmar Senha</label>
          <input
            type="password"
            name="confirmarSenha"
            value={formData.confirmarSenha}
            onChange={handleChange}
            placeholder="Confirme sua senha"
          />
          {erros.confirmarSenha && <span className="error">{erros.confirmarSenha}</span>}
        </div>

        <div className="form-group">
          <label>Apelido</label>
          <input
            type="text"
            name="apelido"
            value={formData.apelido}
            onChange={handleChange}
            placeholder="Como posso te chamar?"
          />
          {erros.apelido && <span className="error">{erros.apelido}</span>}
        </div>

        <button type="submit" style={{ marginTop: '10px' }}>
          {editandoId ? 'Atualizar Usuário' : 'Cadastrar Usuário'}
        </button>
      </form>

      <hr />

      <h3>Usuários cadastrados</h3>
      <ul>
        {usuarios.map((user) => (
          <li key={user.id}>
            <strong>{user.nome}</strong> ({user.apelido}) - {user.email}
            <br />
            <button onClick={() => handleEdit(user)} style={{ marginRight: '10px' }}>
              Editar
            </button>
            <button onClick={() => handleDelete(user.id)}>Excluir</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Cadastro;
