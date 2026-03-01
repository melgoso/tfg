import React, { useState, useEffect } from 'react';
import httpService from '../../utils/httpService';
import Mascotas from '../listMascotas/listMascotas';
import MenuPerfil from '../menuPerfil/menuPerfil';
import './misMascotas.css';

function MisMascotas() {

    const [favoritas, setFavoritas] = useState([]);
    const [isLoading, setIsLoading] = useState(true); // Estado para controlar si la petición está en curso

    useEffect(() => {
        let id = window.localStorage.getItem('userId');
        document.title = "Mis Mascotas";
        const fetchFavoritas = async () => {
            try {
                const response = await httpService.get(`usuario/extended/${id}`);
                setFavoritas(response.mascotasFavoritas);
            } catch (error) {
                console.error('Error al obtener las mascotas favoritas:', error);
            } finally {
                setIsLoading(false); // Marca la petición como completada, independientemente de si fue exitosa o no
            }
        };
        fetchFavoritas();
    }, []);

    return (
        <div className="container menu-mis-mascotas">
            <MenuPerfil></MenuPerfil>

            <div className="content" id="contenido">
                <div className='content-title'>
                    <h5>Mis Mascotas Favoritas</h5>
                </div>
                {isLoading ? (
                    <span className="spinner-border spinner-border-lg me-2" aria-hidden="true"></span>
                ) : favoritas.length === 0 ? (
                    <p>No has marcado ninguna mascota como favorita. <i className="fa-solid fa-cat"></i></p>
                ) : (
                    <Mascotas listaMascotas={favoritas} />
                )}
            </div>
        </div>
    );
}

export default MisMascotas;
