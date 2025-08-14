import React from "react";
import './Home.css'; // Lembre de criar esse arquivo para os estilos

function Home() {
  return (
    <div className="container">
    

      <section className="banner">
        <div className="banner-content">
          <h2>Bem-vindo à DigitalDrive</h2>
          <p>Os melhores carros novos e seminovos, com garantia e procedência.</p>
          <a href="/Usuario" className="botao"> Anunciar meu carro</a>
        </div>
      </section>

      <section className="info">
        <h3>Por que escolher a Digital Drive?</h3>
        <ul>
          <li>✔️ Carros revisados e com garantia</li>
          <li>✔️ Atendimento especializado</li>
          <li>✔️ Financiamento facilitado</li>
        </ul>
      </section>

      <footer className="footer">
        <p>&copy; 2025 Digital Drive. Todos os direitos reservados.</p>
      </footer>
    </div>
  );
}

export default Home;