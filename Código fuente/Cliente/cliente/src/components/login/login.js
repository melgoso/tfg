import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import httpService from '../../utils/httpService';
import './login.css';

function Login() {
    const [email, setEmail] = useState('');
    const [contrasena, setContrasena] = useState('');
    const [message, setMessage] = useState(null);
    const [role, setRole] = useState('usuario');

    useEffect(() => {
        document.title = "PetPals: Inicio Sesión";
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    }, []);

    const handleLogin = async () => {
        document.getElementById('loading-spinner').style.display = 'block';
        try {
            await httpService.login(email, contrasena, role);
            setMessage("Sesión iniciada");
            window.location.href = '/';
        } catch (error) {
            document.getElementById('loading-spinner').style.display = 'none';
            setMessage(error.message);
        }
    };

    const handleKeyDown = (event) => {
        if (event.key === 'Enter') {
            handleLogin();
        }
    };

    return (
        <div className="login-container">
            <div className="row roles">
                <div className={`col col-md-6 ${role === 'usuario' ? 'selected-role' : ''}`}>
                    <button className='btn roles' onClick={() => setRole('usuario')}>
                        Usuario
                    </button>
                </div>
                <div className={`col col-md-6 ${role === 'refugio' ? 'selected-role' : ''}`}>
                    <button className='btn roles' onClick={() => setRole('refugio')}>
                        Refugio
                    </button>
                </div>
            </div>
            <div className="title-inicio-sesion">
                <div id="loading-spinner"></div>
            </div>
            {message && <p className="message-info">{message}</p>}
            <form>
                <div className="form-group">
                    <label className="login-label" htmlFor="username">Email:</label>
                    <input
                        id="username"
                        className="form-control"
                        type="text"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        onKeyDown={handleKeyDown}
                    />
                </div>
                <div className="form-group">
                    <label className="login-label" htmlFor="password">Contraseña:</label>
                    <input
                        id="password"
                        className="form-control"
                        type="password"
                        value={contrasena}
                        onChange={(e) => setContrasena(e.target.value)}
                        onKeyDown={handleKeyDown}
                    />
                </div>
                <button className="login-button" type="button" onClick={handleLogin}>
                    Iniciar Sesión
                </button>
                <br />
                <div className="signUp">
                    ¿No tienes cuenta? 
                    <Link to="/signup" className="link-signup">Regístrate</Link> para acceder a PetPals.
                </div>
            </form>
        </div>
    );
}

export default Login;
