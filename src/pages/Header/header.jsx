import { Link } from 'react-router-dom'
import Logo from '../img/logo.jpg'

function Header() {

  return (
    <header>
      <div>
        <a href='/'>
        <img src={Logo} alt='Logo' title='Logo Pizzaria' />
        </a>
      </div>
      <nav>
        <a href="/" className="abas">Home</a>
        <span className="separador"> | </span>
      <a href="/Usuario" className="abas">Usuário</a>
        <span className='separador'> | </span>
        <a href="/DadosVeiculo" className="abas">Dados Veículo</a>
        <span className="separador"> | </span>
        <a href="/produto" className="abas">Veiculos</a>
        <span className='separador'> | </span>
       
      </nav>
    </header>
  );
}
export default Header;