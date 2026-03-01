import React, { useEffect, useState } from 'react';
import httpService from '../../utils/httpService';
import { BASE_URL } from '../../config'; 
import { Link } from 'react-router-dom';
import './misPeticionesRefugio.css';

function MisPeticionesRefugio() {

    const [msj, setMsj] = useState(null);
    const [cancelingPetition, setCancelingPetition] = useState(false);
    const [filterType, setFilterType] = useState('all');
    const [filteredPetitions, setFilteredPetitions] = useState([]);
    const [listaPeticiones, setListaPeticiones] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        document.title = window.localStorage.getItem('userName') + ": Peticiones";
        let id = window.localStorage.getItem('userId');
        const fetchPeticiones = async () => {
            try {
                const response = await httpService.get(`refugio/${id}/peticiones`);
                setListaPeticiones(response);
            } catch (error) {
                console.error('Error al obtener las peticiones:', error);
            } finally {
                setIsLoading(false);
            }
        };
        fetchPeticiones();
    }, []);

    useEffect(() => {
        setFilteredPetitions(
            filterType === 'all' ? listaPeticiones
                : listaPeticiones.filter(petition => petition.tutela === (filterType === 'adopcion' ? true : false))
        );
    }, [listaPeticiones, filterType]);

    const cancelPetition = async (peticionId) => {
        try {
            setCancelingPetition(true);
            await httpService.delete(`tutela/${peticionId}`);
            setListaPeticiones(listaPeticiones.filter(p => p.id !== peticionId));
            setMsj('Petición cancelada correctamente');
        } catch (error) {
            setMsj('Error al cancelar la petición: ' + error.message);
            console.error('Error al cancelar la petición:', error);
        } finally {
            setCancelingPetition(false);
        }
    };

    const acceptPetition = async (peticionId) => {
        try {
            setMsj('Aceptando la petición...');
            await httpService.post(`tutela/${peticionId}`);
            setListaPeticiones(listaPeticiones.filter(p => p.id !== peticionId));
            setMsj('Petición aceptada!');
        } catch (error) {
            setMsj('Error al cancelar la petición: ' + error.message);
            console.error(error);
        }
    };

    return (
        <div className="container-menu">

            <div className="content" id="contenido">
                <div className="content-title">
                    <h5>Mis Peticiones</h5>
                </div>

                <div>
                    <button className={`btn btn-outline-secondary ${filterType === 'all' && 'active'}`} disabled={isLoading} onClick={() => setFilterType('all')}>Todas</button>
                    <button className={`btn btn-outline-secondary ${filterType === 'adopcion' && 'active'}`} disabled={isLoading} onClick={() => setFilterType('adopcion')}>Adopciones</button>
                    <button className={`btn btn-outline-secondary ${filterType === 'acogida' && 'active'}`} disabled={isLoading} onClick={() => setFilterType('acogida')}>Acogidas</button>
                </div>

                {isLoading ? (
                    <span className="spinner-border spinner-border-lg m-2" aria-hidden="true"></span>
                ) : (
                    <div className="petition-list-container">
                        {filteredPetitions.length > 0 ? (
                            <ul className="petition-list">
                                {filteredPetitions.map(peticion => (
                                    <li className="peticion-card" key={peticion.id}>
                                        <div className="peticion-info order-1" id="foto-peticion">
                                            <img src={BASE_URL + "imagen/mascota/" + peticion.fotoMascota} className="img-fluid peticion" alt="Mascota" />
                                        </div>
                                        <div className="peticion-info order-2">
                                            <Link to={`/anuncio/${peticion.mascotaId}`} className="custom-link-peticion">
                                                <h4 className='peticion-link-datos'>{peticion.nombreMascota}</h4>
                                            </Link>
                                            <p>{peticion.tutela ? 'Adopción' : 'Acogida'}</p>
                                            <br></br>
                                        </div>
                                        <div className="peticion-info order-3">
                                            <Link to={`/usuario/${peticion.usuarioId}`} className="custom-link-peticion">
                                                <h4 className='peticion-link-datos'>{peticion.nombreUser}</h4>
                                            </Link>
                                            <p className="mensaje">Mensaje: {peticion.mensaje || '* No hay mensaje *'}</p>
                                            <p>Tlf. de contacto: {peticion.telefono}</p>
                                        </div>
                                        <div className="peticion-info order-4">
                                            <p>Tipo de tutela: </p><h4 className='peticion-nombre-usuario'>{peticion.tutela ? 'Adopción' : 'Acogida'}</h4>
                                            <br />
                                            <br />
                                        </div>
                                        <div className="peticion-buttons order-5">
                                            <button className="btn btn-success cancel-peticion" data-bs-toggle="modal"
                                                data-bs-target="#message" onClick={() => acceptPetition(peticion.id)}>
                                                <i className="fa-solid fa-check"></i>
                                            </button>
                                            <button className="btn btn-danger cancel-peticion" data-bs-toggle="modal"
                                                data-bs-target="#message" onClick={() => cancelPetition(peticion.id)}
                                                disabled={cancelingPetition}>
                                                <i className="fa-solid fa-xmark"></i>
                                            </button>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        ) : (
                            <div>
                                <p className="no-petitions-message p-0">No hay peticiones que mostrar.</p>
                            </div>
                        )}
                        <h6>Nº peticiones: {filteredPetitions.length}</h6>
                        <div className="modal fade" id="message" aria-hidden="true" aria-labelledby="exampleModalToggleLabel2" tabIndex="-1">
                            <div className="modal-dialog modal-dialog-centered">
                                <div className="modal-content">
                                    <div className="modal-body">
                                        {cancelingPetition ? (
                                            <p className="msj">
                                                <span className="spinner-border spinner-border-lg me-2" aria-hidden="true"></span>
                                                Cancelando la petición...
                                            </p>
                                        ) : (
                                            msj && <p className="msj">{msj}</p>
                                        )}
                                    </div>
                                    <div className="modal-footer">
                                        <button className="btn btn-secondary cerrar-confirmacion" data-bs-dismiss="modal" onClick={() => setMsj(null)}>Cerrar</button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}

export default MisPeticionesRefugio;