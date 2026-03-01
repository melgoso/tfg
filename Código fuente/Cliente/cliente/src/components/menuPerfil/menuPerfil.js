import { Link, useLocation } from 'react-router-dom';
import './menuPerfil.css';

function MenuPerfil() {

    const location = useLocation();

    return (
            <div className="menu">
                <ul>
                    <li>
                        <Link to={`/favoritas`} className="dropdown-item">
                            <button className={location.pathname === '/favoritas' ? 'menu-item-selected' : ''}>
                                Mascotas Favoritas
                            </button>
                        </Link>
                    </li>
                    <li>
                        <Link to={`/peticiones`} className="dropdown-item">
                            <button className={location.pathname === '/peticiones' ? 'menu-item-selected' : ''}>
                                Peticiones
                            </button>
                        </Link>
                    </li>
                    <li>
                        <Link to={`/tutelas`} className="dropdown-item">
                            <button className={location.pathname === '/tutelas' ? 'menu-item-selected' : ''}>
                                Tutelas
                            </button>
                        </Link>
                    </li>
                </ul>
            </div>
        
    );
}

export default MenuPerfil;