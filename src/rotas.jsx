//npm install react-router-dom
//npm install json-server
//npm install -g json-server

//comando de inicializacao
//npx json-server --watch db.json --port 3001
//npm run dev

import { BrowserRouter, Routes, Route, Outlet } from "react-router-dom";
import Header from './pages/Header/header';
import Home from './pages/Home/home';
import DadosVeiculo from './pages/DadosVeiculo/DadosVeiculo';
import Veiculos from "./pages/Veiculos/produto";
import Usuario from "./pages/Usuario/Usuario";
import Cadastro from "./pages/Cadastro/cadastro";

function RoutesApp (){

    return(
        <BrowserRouter>
            <Header />
                <Routes>

                    <Route path="/" element={<Home/>}/>
                    <Route path="/DadosVeiculo" element={<DadosVeiculo/>}/>
                    <Route path="/Usuario" element={<Usuario/>}/>
                    <Route path="/produto" element={<Veiculos/>}/>
                   <Route path="/cadastro" element={<Cadastro/>}/>
                    {/*<Route path="/funcionario" element={<Funcionario/>}/>*/}
                </Routes>
        </BrowserRouter>
    );
}
export default RoutesApp