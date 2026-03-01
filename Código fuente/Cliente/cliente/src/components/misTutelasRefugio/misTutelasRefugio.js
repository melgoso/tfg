import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import httpService from '../../utils/httpService';
import { BASE_URL } from '../../config'; 
import './misTutelasRefugio.css';

function MisTutelasRefugio() {
    const [msj, setMsj] = useState(null);
    const [finalizarTutela, setFinalizarTutela] = useState(false);
    const [filterType, setFilterType] = useState('all');
    const [filteredName, setFilteredName] = useState('');
    const [filteredTutelas, setFilteredTutelas] = useState([]);
    const [listaTutelas, setListaTutelas] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        document.title = window.localStorage.getItem('userName') + ": Tutelas";
        let id = window.localStorage.getItem('userId');
        const fetchTutelas = async () => {
            try {
                const response = await httpService.get(`refugio/${id}/tutelas`);
                setListaTutelas(response);
            } catch (error) {
                console.error('Error al obtener las tutelas:', error);
            } finally {
                setIsLoading(false);
            }
        };
        fetchTutelas();
    }, []);

    useEffect(() => {
        setFilteredTutelas(
            listaTutelas.filter(tutela => {
                const matchType = filterType === 'all' || tutela.tipoCustodia === filterType.toUpperCase();
                const matchName = filteredName === '' || tutela.nombreMascota.toLowerCase().includes(filteredName.toLowerCase());
                const isFinalizada = !!tutela.fechaFin;
                const isInCurso = !isFinalizada;

                if (filterType === 'finalizadas') {
                    return isFinalizada && matchName;
                } else if (filterType === 'curso') {
                    return isInCurso && matchName;
                } else {
                    return matchType && matchName;
                }
            })
        );
    }, [listaTutelas, filterType, filteredName]);



    const finishTutela = async (tutelaId) => {
        try {
            setFinalizarTutela(true);
            await httpService.put(`tutela/${tutelaId}`);
            setFilteredTutelas(prevTutelas => prevTutelas.map(tutela => {
                if (tutela.id === tutelaId) {
                    return { ...tutela, fechaFin: new Date().toLocaleDateString('es-ES') }; // Puedes ajustar la fecha según tu lógica
                } else {
                    return tutela;
                }
            }));
            setMsj('Tutela finalizada correctamente');
        } catch (error) {
            setMsj('Error al finalziar la tutela: ' + error.message);
            console.error('Error al finalizar la tutela:', error);
        } finally {
            setFinalizarTutela(false);
        }
    };

    return (
        <div className="container-menu">
            <div className="content" id="contenido">
                <div className="content-title">
                    <h5>Mis Tutelas</h5>
                </div>
                <div className="mb-3">
                    <button className={`btn btn-outline-secondary ${filterType === 'all' && 'active'}`} disabled={isLoading}
                        onClick={() => setFilterType('all')}>Todas</button>
                    <button className={`btn btn-outline-secondary ${filterType === 'adopcion' && 'active'}`} disabled={isLoading}
                        onClick={() => setFilterType('adopcion')}>Adopciones</button>
                    <button className={`btn btn-outline-secondary ${filterType === 'acogida' && 'active'}`} disabled={isLoading}
                        onClick={() => setFilterType('acogida')}>Acogidas</button>
                    <button className={`btn btn-outline-secondary ${filterType === 'curso' && 'active'}`} disabled={isLoading}
                        onClick={() => setFilterType('curso')}>En curso</button>
                    <button className={`btn btn-outline-secondary ${filterType === 'finalizadas' && 'active'}`} disabled={isLoading}
                        onClick={() => setFilterType('finalizadas')}>Finalizadas</button>
                </div>
                <div className="form-group-busqueda-nombre">
                    <input className="form-control busqueda" type="text" placeholder="Buscar por nombre de mascota" value={filteredName} onChange={(e) => setFilteredName(e.target.value)} />
                </div>
                {isLoading ? (
                    <span className="spinner-border spinner-border-lg me-2" aria-hidden="true"></span>
                ) : (
                    <div className="petition-list-container">
                        {filteredTutelas.length > 0 ? (
                            <ul className="petition-list">
                                {filteredTutelas.map(tutela => (
                                    <li className="tutela-card" key={tutela.id}>
                                        <div className="tutela-info order-1" id="foto-tutela">
                                            <img src={BASE_URL + "imagen/mascota/" + tutela.fotoMascota} className="img-fluid peticion" alt="Mascota" />
                                        </div>
                                        <div className="tutela-info order-2">
                                            <Link to={`/anuncio/${tutela.mascotaId}`} className="custom-link-tutelas">
                                                <h4 className='tutela-nombre-mascota'>{tutela.nombreMascota}</h4>
                                            </Link>
                                            <p>Fecha de inicio: {tutela.fechaComienzo}</p>
                                            <p>Fecha de fin: {tutela.fechaFin ? tutela.fechaFin : <strong>En curso</strong>}</p>
                                            <br />
                                            <br />
                                        </div>
                                        <div className="tutela-info order-3">
                                            <p>Bajo la tutela de: </p>
                                            <Link to={`/usuario/${tutela.userId}`} className="custom-link-tutelas">
                                                <h4 className='tutela-nombre-mascota'>{tutela.nombreUser}</h4>
                                            </Link>
                                            <br />
                                            <br />
                                            <br />
                                        </div>
                                        <div className="tutela-info order-4">
                                            <p>Tipo de tutela: </p><h4 className='tutela-nombre-usuario'>{tutela.tipoCustodia === 'ADOPCION' ? 'Adopción' : 'Acogida'}</h4>
                                            <br />
                                            <br />
                                            <br />
                                        </div>
                                        <div className="tutela-buttons order-5">
                                            <button className={`btn ${tutela.fechaFin ? 'btn-primary' : 'btn-danger'}`} data-bs-toggle="modal"
                                                data-bs-target="#message" onClick={() => finishTutela(tutela.id)}
                                                disabled={tutela.fechaFin}>
                                                {tutela.fechaFin ? "Finalizada" : "Finalizar"}
                                            </button>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        ) : (
                            <div>
                                <p className="no-tutelas-message p-0">No hay tutelas que mostrar.</p>
                            </div>
                        )}
                        <h6>Nº tutelas: {filteredTutelas.length}</h6>
                        <div className="modal fade" id="message" aria-hidden="true" aria-labelledby="exampleModalToggleLabel2" tabIndex="-1">
                            <div className="modal-dialog modal-dialog-centered">
                                <div className="modal-content">
                                    <div className="modal-body">
                                        {finalizarTutela ? (
                                            <p className="msj">
                                                <span className="spinner-border spinner-border-lg me-2" aria-hidden="true"></span>                                                Finalizando la tutela...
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

export default MisTutelasRefugio;
