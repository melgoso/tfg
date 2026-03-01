import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import httpService from '../../utils/httpService';
import { BASE_URL } from '../../config'; 
import './mascota.css';

function Anuncio() {
    const { id } = useParams();
    const [error, setError] = useState(null);
    const [msj, setMsj] = useState(null);
    const [favorited, setFavorited] = useState(false);
    const [cargandoPeticion, setCargandoPeticion] = useState(false);

    const [mascota, setMascota] = useState({});

    // Función para alternar el estado del botón 'añadir a Favoritos'
    const toggleFavorite = async () => {
        try {
            setFavorited(prevState => !prevState);
            const url = favorited ? `usuario/${localStorage.getItem('userId')}/dislike/${id}` :
                `usuario/${localStorage.getItem('userId')}/like/${id}`
            await httpService.patch(url);
        } catch (error) {
            console.error('Error al obtener la mascota:', error);
        }
    };

    // Peticion http para recuperar la info de la mascota
    useEffect(() => {
        document.title = mascota.nombre;
        const fetchMascota = async () => {
            try {
                const response = await httpService.get(`mascota/${id}`);
                setMascota(response);
                const isFavorita = await httpService.get(`usuario/favorita/${localStorage.getItem('userId')}/${id}`);
                setFavorited(isFavorita);
            } catch (error) {
                setError("La mascota que estás buscando no existe.");
                console.error('Error al obtener la mascota:', error);
            }
        };
        fetchMascota();
    }, [id, mascota.nombre]);

    // Función para manejar el envío de la petición de adopción
    const handleAdopcion = async (e) => {
        e.preventDefault();
        const btnVolver = document.getElementById('btn-volver');
        btnVolver.style.display = 'none';
        const validacion = validarFormulario();
        if (validacion !== true) {
            btnVolver.style.display = 'block';
            setMsj(validacion);
        } else {
            try {
                setCargandoPeticion(true);
                const data = {
                    usuarioId: localStorage.getItem('userId'),
                    mascotaId: mascota.id,
                    telefono: document.getElementById('tlf-peticion').value,
                    tutela: document.getElementById('tutela-peticion').value === 'Acogida' ? false : true,
                    mensaje: document.getElementById('comentario-peticion').value
                };
                await httpService.post(`/tutela/peticion`, data);

                setMsj("La petición ha sido enviada");
                // Borrar los datos introducidos
                document.getElementById('tlf-peticion').value = '';
                document.getElementById('tutela-peticion').selectedIndex = 0;
                document.getElementById('comentario-peticion').value = '';
            } catch (error) {
                setMsj("Error: " + error.message);
                console.error('Error al enviar la petición:', error);
            } finally {
                setCargandoPeticion(false);
                btnVolver.style.display = 'none';
            }
        }
    };

    function validarFormulario() {
        var formulario = document.getElementById("formPeticion");
        var telefonoInput = document.getElementById("tlf-peticion");
        var tutelaInput = document.getElementById("tutela-peticion");

        if (!formulario.checkValidity()) {
            if (!telefonoInput.validity.valid)
                return "Número de teléfono inválido: " + telefonoInput.validationMessage;

            if (!tutelaInput.validity.valid)
                return "Selecciona tu preferencia: " + tutelaInput.validationMessage;

            return "El formulario no es válido.";
        }
        return true;
    }

    const handleVolver = () => {
        setMsj(null);
        const btnVolver = document.getElementById('btn-volver');
        btnVolver.style.display = 'none';
    };

    return (
        <div className="container">
            {mascota.nombre ? (
                <><div className="row mascota">
                    <div className="col col-6 col-md-5 order-1 order-md-1">
                        <div id="carrusel-fotos" className="carousel slide">
                            <div className="carousel-indicators">
                                {mascota.fotos.map((foto, index) => (
                                    <button
                                        key={index}
                                        type="button"
                                        data-bs-target="#carrusel-fotos"
                                        data-bs-slide-to={index}
                                        className={index === 0 ? "active" : ""}
                                        aria-current={index === 0 ? "true" : undefined}
                                        aria-label={`Slide ${index + 1}`}
                                    ></button>
                                ))}
                            </div>
                            <div className="carousel-inner">
                                {mascota.fotos.map((foto, index) => (
                                    <div key={index} className={`carousel-item ${index === 0 ? 'active' : ''}`}>
                                        <img src={`${BASE_URL}imagen/mascota/${foto}`} className="d-block w-100" alt={`Foto ${index}`} />
                                    </div>
                                ))}
                            </div>
                            <button className="carousel-control-prev" type="button" data-bs-target="#carrusel-fotos" data-bs-slide="prev">
                                <span className="carousel-control-prev-icon" aria-hidden="true"></span>
                                <span className="visually-hidden">Previous</span>
                            </button>
                            <button className="carousel-control-next" type="button" data-bs-target="#carrusel-fotos" data-bs-slide="next">
                                <span className="carousel-control-next-icon" aria-hidden="true"></span>
                                <span className="visually-hidden">Next</span>
                            </button>
                        </div>
                    </div>
                    <div className="col col-md-7 order-2 order-md-2">
                        <div className="div-title" >
                            <h2 className="pet-name">{mascota.nombre}</h2>
                            <h5 className="pet-specie" >{mascota.especie}</h5>
                            <div className="tipo_caso" ><h4>{mascota.estado}</h4></div>
                        </div>
                        <div className="card-anuncio" >
                            <div className="card-body-info">
                                <div className="info">
                                    <div className="row">
                                        <div className="col-md-4">
                                            <div className="grid-item">
                                                <h6>Raza</h6>
                                                <h5>{mascota.raza}</h5>
                                            </div>
                                        </div>
                                        <div className="col-md-4">
                                            <div className="grid-item">
                                                <h6>Sexo</h6>
                                                <h5
                                                    className={mascota.sexo === 'HEMBRA' ? 'hembra' : (mascota.sexo === 'MACHO' ? 'macho' : 'sin_identificar')} >
                                                    {mascota.sexo !== 'SIN_IDENTIFICAR' ? mascota.sexo : 'SIN IDENTIFICAR'}
                                                </h5>
                                            </div>
                                        </div>
                                        <div className="col-md-4">
                                            <div className="grid-item">
                                                <h6>Peso</h6>
                                                <h5>{mascota.peso}kg</h5>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="row">
                                        <div className="col-md-4">
                                            <div className="grid-item">
                                                <h6>Estado</h6>
                                                <h5>{mascota.estado}</h5>
                                            </div>
                                        </div>
                                        <div className="col-md-4">
                                            <div className="grid-item">
                                                <h6>Edad</h6>
                                                <h5>{mascota.edad} años</h5>
                                            </div>
                                        </div>
                                        <div className="col-md-4">
                                            <div className="grid-item">
                                                <h6>Refugio</h6>
                                                <Link className="link-refugio" to={`/refugio/${mascota.idRefugio}`}>
                                                    <h5>{mascota.nombreRefugio}</h5>
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="row">
                                        <div className="col-md-12">
                                            <div className="grid-item">
                                                <p>{mascota.descripcion}</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                            </div>
                        </div>
                        <div>
                            <button className={`favorite-button ${favorited ? 'favorited' : ''}`} onClick={toggleFavorite}>
                                {favorited ? <i className="fa-solid fa-heart"></i> : <i className="fa-regular fa-heart"></i>}
                                {favorited ? 'Añadido a Favoritos' : 'Añadir a Favoritos'}
                            </button>
                        </div>
                    </div>
                </div>


                    <div className="row">
                        <div className="col col-12 col-md-5 col-sm-12 order-1">
                            <div className="salud-div">
                                <ul className="list-group salud">
                                    <li className="list-group-item salud tit">
                                        <label className="salud-titulo">Salud del animal</label>
                                    </li>
                                    <li className="list-group-item salud">
                                        <span className="check">{mascota.vacunado ? <i className="fa-regular fa-circle-check"></i> : <i className="fa-solid fa-xmark"></i>}</span>
                                        <label className="form-check-label">Vacunación</label>
                                    </li>
                                    <li className="list-group-item salud">
                                        <span className="check">{mascota.desparasitado ? <i className="fa-regular fa-circle-check"></i> : <i className="fa-solid fa-xmark"></i>}</span>
                                        <label className="form-check-label">Desparasitación</label>
                                    </li>
                                    <li className="list-group-item salud">
                                        <span className="check">{mascota.esterilizado ? <i className="fa-regular fa-circle-check"></i> : <i className="fa-solid fa-xmark"></i>}</span>
                                        <label className="form-check-label">Esterilización</label>
                                    </li>
                                    <li className="list-group-item salud">
                                        <span className="check">{mascota.microchip ? <i className="fa-regular fa-circle-check"></i> : <i className="fa-solid fa-xmark"></i>}</span>
                                        <label className="form-check-label">Microchip</label>
                                    </li>
                                </ul>
                            </div>
                        </div>
                        <div className="col col-12 col-md-7 col-sm-12 order-2">
                            <div className="botones_adopcion">
                                <h4 className="preg" >¿Te gustaría dar un hogar a {mascota.nombre}?</h4>
                                <br></br>
                                <h5>Manda una solicitud de adopción al refugio y te notificaremos lo antes posible del resultado. </h5>
                                <br></br>
                                <div className="btn-toolbar" role="toolbar" aria-label="Toolbar with button groups">
                                    <button type="button" className="btn adoptar" data-bs-toggle="modal" data-bs-target="#modal-adopcion" disabled={mascota.estado === "ADOPTADO" || mascota.estado === "ACOGIDO"}>Enviar petición <i className="fa-solid fa-heart"></i></button>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/*PRIMER MODAL PARA LA PETICION*/}
                    <div className="modal fade" data-bs-backdrop="static" data-bs-keyboard="false" id="modal-adopcion" tabIndex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
                        <div className="modal-dialog modal-dialog-centered">
                            <div className="modal-content">
                                <div className="modal-header">
                                    <h3 id="exampleModalLabel">Adopta a {mascota.nombre}</h3>
                                    <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                                </div>
                                <div className="modal-body">
                                    <form id="formPeticion" className="form-peticion">
                                        <label className="mb-3" >Deberás proporcionar los siguientes datos para realizar la petición.</label>
                                        <div className="mb-3">
                                            <div className="form-floating">
                                                <input id="tlf-peticion" type="tel" className="form-control tel"
                                                    inputMode="numeric"  // Acepta solo entrada numérica
                                                    pattern="\d{9}"    // Acepta hasta 6 dígitos
                                                    maxLength="9" required />
                                                <label className="floatingTextarea">Número de teléfono <span className="asterisco">*</span></label>
                                            </div>
                                        </div>
                                        <div className="mb-3">
                                            <div className="form-floating">
                                                <select id="tutela-peticion" className="form-select" required>
                                                    <option value="Acogida">Acogida</option>
                                                    <option value="Adopcion">Adopción</option>
                                                </select>
                                                <label>Selecciona tu preferencia <span className="asterisco">*</span></label>
                                            </div>
                                        </div>
                                        <div className="mb-3">
                                            <div className="form-floating">
                                                <textarea id="comentario-peticion" className="form-control mensaje" />
                                                <label className="floatingTextarea">Comentario <span className="opcional">(opcional)</span></label>
                                            </div>
                                        </div>
                                        <div className="footer-adopcion">
                                            <button type="button" className="btn btn-secondary" data-bs-dismiss="modal">Descartar</button>
                                            <button className="btn btn-primary"
                                                data-bs-toggle="modal" data-bs-target="#message"
                                                id="btnEnviarPeticion" onClick={handleAdopcion}>Enviar petición</button>
                                        </div>
                                    </form>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/*SEGUNDO MODAL PARA LA CONFIRMACIÓN*/}
                    <div className="modal fade" id="message" aria-hidden="true" aria-labelledby="exampleModalToggleLabel2" tabIndex="-1">
                        <div className="modal-dialog modal-dialog-centered">
                            <div className="modal-content">
                                <div className="modal-header">
                                    <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                                </div>
                                <div className="modal-body text-center">
                                    {cargandoPeticion ? (
                                        <span className="spinner-border spinner-border-lg me-2" aria-hidden="true"></span>
                                    ) : (
                                        <>{msj && <p className="msj">{msj}</p>}</>
                                    )}
                                </div>
                                <div className="modal-footer">
                                    <button className="btn btn-primary" id="btn-volver"
                                        data-bs-target="#modal-adopcion" data-bs-toggle="modal"
                                        onClick={handleVolver} >Volver al formulario</button>
                                    <button className="btn btn-secondary cerrar-confirmacion" data-bs-dismiss="modal">Cerrar</button>
                                </div>
                            </div>
                        </div>
                    </div>

                </>
            ) : (
                <div className="container">
                    {error ? (
                        <div>
                            <div className="text-center">
                                <p><strong>{error} <i class="fa-solid fa-locust"></i></strong></p>
                            </div>
                        </div>
                    ) : (
                        <div className="cargando">
                            <p>Cargando información de la mascota...</p>
                            <span className="spinner-border spinner-border-lg me-2" aria-hidden="true"></span>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}

export default Anuncio;