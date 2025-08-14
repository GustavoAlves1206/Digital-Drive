import { useState, useEffect } from "react";
import React from "react";
import api from "axios";

const Login = () => {
    return(
    
        <div className="app-container">
            <div className="main-content">
                Login
            </div>

            <form>
                <div className="form-group">
                    <label>Email</label>
                    <input type="text" placeholder="Nome do Produto" required onChange={(e)=>setEmail(e.target.value)}/>
                </div>
                <div className="form-group">
                    <label>Senha</label>
                    <input type="text" placeholder="Descrição do Produto" onChange={(e)=>setSenha(e.target.value)}/>
                </div>
                           
                <div className="form-group">
                  <button onClick={handleSubmit}>Cadastrar Produto</button>
                </div>

            </form>
            </div>
    );

}
export default Login