import React, { useEffect, useState } from 'react';
import httpService from '../../utils/httpService';
import { BASE_URL } from '../../config'; 
import MenuPerfil from '../menuPerfil/menuPerfil';
import { Link } from 'react-router-dom';
import './misTutelas.css';

function MisTutelas() {
    const [filterType, setFilterType] = useState('all'); // Estado para almacenar el tipo de filtro (adopción, acogida o todos)
    const [tutelas, setTutelas] = useState([]);
    const [isLoading, setIsLoading] = useState(true); // Estado para controlar si la petición está en curso

    useEffect(() => {
        let id = window.localStorage.getItem('userId');
        document.title = "Mis Mascotas";
        const fetchTutelas = async () => {
            try {
                const response = await httpService.get(`usuario/extended/${id}`);
                setTutelas(response.tutelas);
            } catch (error) {
                console.error('Error al obtener las mascotas favoritas:', error);
            } finally {
                setIsLoading(false); // Marca la petición como completada, independientemente de si fue exitosa o no
            }
        };
        fetchTutelas();
    }, []);

    useEffect(() => {
        document.title = "Mis Tutelas";
    }, []);

    // Filtrar tutelas según el tipo de custodia seleccionado
    const filteredTutelas = tutelas.filter(tutela => {
        if (filterType === 'all') {
            return true; // Mostrar todas las tutelas si no hay filtro o si es 'all'
        } else if (filterType === 'adopcion' || filterType === 'acogida') {
            return tutela.tipoCustodia === filterType.toUpperCase(); // Filtrar según el tipo de custodia seleccionado
        } else if (filterType === 'activas') {
            return tutela.fechaFin === null;
        } else { //si es 'finalizadas'
            return tutela.fechaFin !== null;
        }
    });

    return (
        <div className="container menu-mis-mascotas">
            <MenuPerfil></MenuPerfil>

            <div className="content" id="contenido">
                <div className='content-title'>
                    <h5>Mis Tutelas</h5>
                </div>
                <div className="tutelas-list-container">
                    {/* Selector de filtro */}
                    <div className="opciones-filtro-tutelas">
                        <button className={`btn btn-outline-secondary ${filterType === 'all' && 'active'}`} onClick={() => setFilterType('all')} disabled={isLoading}>Todas</button>
                        <button className={`btn btn-outline-secondary ${filterType === 'adopcion' && 'active'}`} onClick={() => setFilterType('adopcion')} disabled={isLoading}>Adopciones</button>
                        <button className={`btn btn-outline-secondary ${filterType === 'acogida' && 'active'}`} onClick={() => setFilterType('acogida')} disabled={isLoading}>Acogidas</button>
                        <button className={`btn btn-outline-secondary ${filterType === 'activas' && 'active'}`} onClick={() => setFilterType('activas')} disabled={isLoading}>Activas</button>
                        <button className={`btn btn-outline-secondary ${filterType === 'finalizadas' && 'active'}`} onClick={() => setFilterType('finalizadas')} disabled={isLoading}>Finalizadas</button>
                    </div>

                    {/* Lista de tutelas filtradas */}
                    {isLoading ? (
                        <span className="spinner-border spinner-border-lg me-2" aria-hidden="true"></span>
                    ) : (
                        <>
                            {filteredTutelas.length > 0 ? (
                                <ul className="tutelas-list">
                                    {filteredTutelas.map(tutela => (
                                        <li className="tutela-card" key={tutela.id}>
                                            <div classname="tutela-info order-1" id="foto-tutela">
                                                <img src={BASE_URL + "imagen/mascota/" + tutela.fotoMascota} className="img-fluid tutela" alt="Mascota" />
                                            </div>
                                            <div className="tutela-info order-3">
                                                <Link to={`/anuncio/${tutela.mascotaId}`} className="custom-link-tutelas">
                                                    <h4 className='tutela-nombre-mascota'>{tutela.nombreMascota}</h4>
                                                </Link>
                                                <p>Fecha de inicio: {tutela.fechaComienzo}</p>
                                                <p>Fecha de fin: {tutela.fechaFin ? tutela.fechaFin : <strong>En curso</strong>}</p>
                                                <br />
                                                <br />
                                            </div>
                                            <div className="tutela-info order-2">
                                                <p>Tipo de tutela: </p><h4 className='tutela-nombre-usuario'>{tutela.tipoCustodia === 'ADOPCION' ? 'Adopción' : 'Acogida'}</h4>
                                                <br />
                                                <br />
                                                <br />
                                            </div>
                                        </li>
                                    ))}
                                </ul>
                            ) : (
                                <div>
                                    <p className="no-tutelas-message p-0">No tienes la tutela de ninguna mascota... de momento. <a href="/">Échale un ojo a algún peludo</a><i className="fa-solid fa-otter"></i></p>
                                </div>
                            )}
                            <h6>Nº tutelas: {filteredTutelas.length}</h6>
                        </>
                    )}
                </div >
            </div>
        </div>
    );
}

export default MisTutelas;
