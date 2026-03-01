import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import httpService from '../../utils/httpService';
import { BASE_URL } from '../../config'; 
import './usuario.css';

function Usuario() {
    const { id } = useParams();
    const [usuario, setUsuario] = useState({});
    const [filtroCustodia, setFiltroCustodia] = useState('');
    const [tutelasFiltradas, setTutelasFiltradas] = useState([]);

    useEffect(() => {
        document.title = usuario ? usuario.nombre : 'Usuario';
    }, [usuario]);

    useEffect(() => {
        const fetchUsuario = async () => {
            try {
                const response = await httpService.get(`usuario/extended/${id}`);
                // Se filtran las tutelas que no están en curso ya que no interesan
                response.tutelas = response.tutelas.filter(tutela => !tutela.fechaFin);
                setUsuario(response);
                setTutelasFiltradas(response.tutelas);
            } catch (error) {
                console.error('Error al obtener el usuario:', error);
            }
        };
        fetchUsuario();
    }, [id]);

    useEffect(() => {
        let tutelasFiltradasTemp = usuario.tutelas || [];
        if (filtroCustodia) {
            tutelasFiltradasTemp = tutelasFiltradasTemp.filter(tutela => tutela.tipoCustodia === filtroCustodia);
        }
        setTutelasFiltradas(tutelasFiltradasTemp);
    }, [usuario, filtroCustodia]);

    return (
        <div className="usuario-container">
            {usuario.nombre ? (
                <>
                    <div className='row mb-4'>
                        <div className='col-lg-3 col-md-5 col-sm-5 col-12 mb-3'>
                            <img src={BASE_URL + "imagen/user/" + usuario.fotoPerfil} className="img-fluid rounded-circle foto-usuario" alt="Foto de perfil" />
                        </div>
                        <div className='col-lg-9 col-md-7 col-sm-7 col-12'>
                            <table className="table table-borderless">
                                <tbody>
                                    <tr>
                                        <td colSpan="2">
                                            <h1>{usuario.nombre} {usuario.apellidos}</h1>
                                        </td>
                                    </tr>
                                    <tr>
                                        <td><i class="fa-solid fa-cake-candles"></i>&nbsp;<strong>Edad:</strong></td>
                                        <td>{usuario.edad}</td>
                                    </tr>
                                    <tr>
                                        <td><i className="fas fa-location-dot"></i>&nbsp;<strong>Ubicación:</strong></td>
                                        <td>{usuario.ubicacion}</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                    <div className='row text-center'>
                        <h3 className='mb-4'>Mascotas a cargo: {usuario.tutelas.length}</h3>
                        <div className='row mb-4 text-center'>
                            <div>
                                <button className={`btn btn-outline-secondary ${filtroCustodia === '' && 'active'}`} onClick={e => setFiltroCustodia("")}>Todas</button>
                                <button className={`btn btn-outline-secondary ${filtroCustodia === 'ADOPCION' && 'active'}`} onClick={e => setFiltroCustodia("ADOPCION")}>Adopciones</button>
                                <button className={`btn btn-outline-secondary ${filtroCustodia === 'ACOGIDA' && 'active'}`} onClick={e => setFiltroCustodia("ACOGIDA")}>Acogidas</button>
                            </div>
                        </div>

                        {tutelasFiltradas.length > 0 ? (
                            tutelasFiltradas.map(tutela => (
                                <li className="tutela-card" key={tutela.id}>
                                    <div className="tutela-info order-1" id="foto-tutela">
                                        <img src={BASE_URL + "imagen/mascota/" + tutela.fotoMascota} className="img-fluid peticion" alt="Mascota" />
                                    </div>
                                    <div className="tutela-info">
                                        <Link to={`/anuncio/${tutela.mascotaId}`} className="custom-link-tutelas">
                                            <h4 className='tutela-nombre-mascota'>{tutela.nombreMascota}</h4>
                                        </Link>
                                        <p>Fecha de inicio: {tutela.fechaComienzo}</p>
                                        <p>Fecha de fin: {tutela.fechaFin ? tutela.fechaFin : <strong>En curso</strong>}</p>
                                        <br />
                                        <br />
                                    </div>
                                    <div className="tutela-info">
                                        <p>Tipo de tutela: </p><h4 className='tutela-nombre-usuario'>{tutela.tipoCustodia === 'ADOPCION' ? 'Adopción' : 'Acogida'}</h4>
                                        <br />
                                        <br />
                                        <br />
                                    </div>
                                </li>
                            ))
                        ) : (
                            <h6>No hay tutelas disponibles.</h6>
                        )}
                        <h6>Nº {filtroCustodia ? (filtroCustodia === 'ADOPCION' ? "adopciones" : "acogidas") : "tutelas"}: {tutelasFiltradas.length}</h6>
                    </div>
                </>
            ) : (
                <div className="loading-message">
                    <span className="spinner-border spinner-border-lg me-2" aria-hidden="true"></span>
                    Cargando usuario...
                </div>
            )}
        </div>
    );
}

export default Usuario;
