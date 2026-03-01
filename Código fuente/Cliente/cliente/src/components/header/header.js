import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './header.css';
import  httpService  from '../../utils/httpService';
import { BASE_URL } from '../../config'; 

function Header() {
    const location = useLocation();

    const [isLoggedIn, setIsLoggedIn] = useState(false);

    useEffect(() => {
        setIsLoggedIn(httpService.isLoggedIn());
    }, [isLoggedIn]);

    const handleLogout = () => {
        httpService.logout();
        setIsLoggedIn(false);
    };

    return (
        <div id="header" className="header">
            <div className="title">
                <div className="logoDiv">
                    <img className="logo" src="logo.png" alt="Mi Logo" />
                    <h2><Link to="/" className="petpals">PetPals</Link></h2>
                </div>
                {isLoggedIn && (
                    <div className="sesion">
                        <div className="dropdown">
                            <button className="btn dropdown-toggle " id="boton-perfil" type="button" data-bs-toggle="dropdown" aria-expanded="false">
                                {localStorage.getItem('userName')}
                            </button>
                            <ul className="dropdown-menu dropdown-menu-end">
                                <li>
                                    <button className="dropdown-item" type="button">
                                        <Link to={`/perfil`} className="dropdown-item"><i className="fa-solid fa-user"></i> Mi Perfil</Link>
                                    </button>
                                </li>
                                <li><hr className="dropdown-divider" /></li>
                                <li>
                                    <button className="dropdown-item" type="button">
                                        <Link to={`/favoritas`} className="dropdown-item"><i className="fa-solid fa-heart"></i>Mis Favoritas</Link>
                                    </button>
                                </li>
                                <li>
                                    <button className="dropdown-item" type="button">
                                        <Link to={`/peticiones`} className="dropdown-item"><i className="fa-solid fa-hand-point-up"></i> Mis Peticiones</Link>
                                    </button>
                                </li>
                                <li>
                                    <button className="dropdown-item" type="button">
                                        <Link to={`/tutelas`} className="dropdown-item"><i className="fa-solid fa-person-shelter"></i> Mis Tutelas</Link>
                                    </button>
                                </li>
                                <li><hr className="dropdown-divider" /></li>
                                <li className="dropdown-item">
                                    <Link to="/" className="dropdown-item" onClick={handleLogout}><i className="fa-solid fa-right-from-bracket"></i> Cerrar Sesión</Link>
                                </li>
                            </ul>
                            <img src={BASE_URL + "imagen/user/" + window.localStorage.getItem('fotoPerfil')} className="img-thumbnail foto-perfil" alt="Foto de perfil" />
                        </div>
                    </div>
                )}
            </div>
            {isLoggedIn && (
                <nav className="navbar navbar-expand-lg bg-body-tertiary">
                    <div className="container-fluid">
                        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#menuDesplegable">
                            <span className="navbar-toggler-icon"></span>
                        </button>
                        <div className="collapse navbar-collapse" id="menuDesplegable">
                            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                                <li className={`nav-item ${location.pathname === '/' ? 'active' : ''}`}>
                                    <Link to="/" className="nav-link">Mascotas</Link>
                                </li>
                                <li className={`nav-item ${location.pathname === '/refugios' ? 'active' : ''}`}>
                                    <Link to="/refugios" className="nav-link">Refugios</Link>
                                </li>
                                <li className={`nav-item ${location.pathname === '/busqueda' ? 'active' : ''}`}>
                                    <Link to="/busqueda" className="nav-link">Búsqueda Avanzada</Link>
                                </li>
                            </ul>
                        </div>
                    </div>
                </nav>
            )}
        </div>
    );
}

export default Header;