import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import httpService from '../../utils/httpService';
import { BASE_URL } from '../../config';
import './mascotaRefugio.css';

function AnuncioRefugio() {
    const { id } = useParams();

    // Estado de la mascota del anuncio
    const [mascota, setMascota] = useState({
        id: '',
        nombre: '',
        especie: '',
        raza: '',
        edad: '',
        sexo: '',
        peso: '',
        descripcion: '',
        estado: '',
        vacunado: '',
        desparasitado: '',
        esterilizado: '',
        microchip: '',
        idRefugio: '',
        nombreRefugio: '',
        fotos: []
    });
    const [message, setMessage] = useState(null);
    const [datosModificacion, setDatosModificacion] = useState({
        id: '',
        nombre: '',
        sexo: '',
        peso: '',
        descripcion: '',
        vacunado: false,
        desparasitado: false,
        esterilizado: false,
        microchip: false
    });

    useEffect(() => {
        document.title = mascota.nombre;
    }, [mascota.nombre]);

    // Peticion http para recuperar la info de la mascota
    useEffect(() => {
        const fetchMascota = async () => {
            try {
                const response = await httpService.get(`mascota/${id}`);
                setMascota(response);
                setDatosModificacion(response);
            } catch (error) {
                console.error('Error al obtener la mascota:', error);
            }
        };
        fetchMascota();
    }, [id]);

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;

        if (type === 'radio' && name === 'sexo') {
            setDatosModificacion(prevState => ({
                ...prevState,
                sexo: value
            }));
        } else if (type === 'checkbox') {
            setDatosModificacion(prevState => ({
                ...prevState,
                [name]: checked
            }));
        } else {
            setDatosModificacion(prevState => ({
                ...prevState,
                [name]: value
            }));
        }
    };

    useEffect(() => {
        setDatosModificacion(mascota);
    }, [mascota]);


    const handleModificacion = async (e) => {
        e.preventDefault();
        try {
            await httpService.put("mascota", datosModificacion);
            setMessage("¡Mascota actualizada!");
            setMascota(prevState => ({
                ...prevState,
                ...datosModificacion
            }));
        } catch (error) {
            setMessage(error.message);
            console.log(error)
        } finally {
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
            setTimeout(() => {
                setMessage(null);
            }, 4000);
        }
    };

    const handleCambioEstado = async (e) => {
        e.preventDefault();
        try {
            const nuevoEstado = e.target.value;
            await httpService.put(`mascota/estado/${mascota.id}?estado=${nuevoEstado}`);
            setMessage("Estado de la mascota actualizado a " + nuevoEstado);
            setMascota(prevState => ({
                ...prevState,
                estado: nuevoEstado.toUpperCase()
            }));
        } catch (error) {
            setMessage(error.message);
        } finally {
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
            setTimeout(() => {
                setMessage(null);
            }, 4000);
        }
    };

    return (
        <div className="container text-center">
            {mascota.nombre ? (
                <><div className="row mascota">
                    <div className="col-6 col-md-5 order-1 order-md-1">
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
                    </div>
                </div>


                    <div className="row mascota">
                        <div className="col col-12 col-md-5 order-1 order-md-1 salud">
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
                        <div className="col col-12 col-md-7 order-2 order-md-2 mod">
                            {message && <h6 className="message-mod">{message}</h6>}
                            <h5 className='titulo-modificacion'>Datos de la mascota:</h5>
                            <div className="accordion" id="accordion">
                                <div className="accordion-item top">
                                    <h2 className="accordion-header">
                                        <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseOne" aria-expanded="false" aria-controls="collapseOne">
                                            <strong>Modificar datos</strong>
                                        </button>
                                    </h2>
                                    <div id="collapseOne" className="accordion-collapse collapse" data-bs-parent="#accordion">
                                        <form onSubmit={handleModificacion}>
                                            <div className="accordion-body">
                                                <div className="form-group">
                                                    <label htmlFor="nombre">Nombre:</label>
                                                    <input
                                                        type="text"
                                                        className="form-control"
                                                        id="nombre"
                                                        name="nombre"
                                                        minLength="3"
                                                        maxLength="20"
                                                        placeholder="Nombre de la mascota"
                                                        value={datosModificacion.nombre}
                                                        onChange={handleChange}
                                                        required
                                                    />
                                                </div>

                                                <div className="form-floating mb-3">
                                                    <input
                                                        type="number"
                                                        className="form-control"
                                                        id="edad"
                                                        name="edad"
                                                        placeholder="Edad de la mascota"
                                                        value={datosModificacion.edad}
                                                        min="0"
                                                        max="100"
                                                        onChange={handleChange}
                                                        required
                                                    />
                                                    <label htmlFor="edad">Edad</label>
                                                </div>

                                                <div className="form-group">
                                                    <label htmlFor="sexo">Sexo:</label>
                                                    <br></br>
                                                    <input type="radio" className="btn-check" name="sexo" id="HEMBRA" autoComplete="off" value="HEMBRA"
                                                        checked={datosModificacion.sexo === 'HEMBRA'} onChange={handleChange} />
                                                    <label className="btn" htmlFor="HEMBRA">Hembra</label>

                                                    <input type="radio" className="btn-check" name="sexo" id="MACHO" autoComplete="off" value="MACHO"
                                                        checked={datosModificacion.sexo === 'MACHO'} onChange={handleChange} />
                                                    <label className="btn" htmlFor="MACHO">Macho</label>

                                                    <input type="radio" className="btn-check" name="sexo" id="SIN_IDENTIFICAR" autoComplete="off" value="SIN_IDENTIFICAR"
                                                        checked={datosModificacion.sexo === 'SIN_IDENTIFICAR'} onChange={handleChange} />
                                                    <label className="btn" htmlFor="SIN_IDENTIFICAR">Sin identificar</label>
                                                </div>

                                                <div className="form-group">
                                                    <label htmlFor="peso" className="form-label">Peso: {datosModificacion.peso} kg</label>
                                                    <input type="range" className="form-range" min="0" max="100" step="0.5" id="peso"
                                                        name="peso" value={datosModificacion.peso} onChange={handleChange} required></input>
                                                </div>

                                                <div className="form-group">
                                                    <label htmlFor="descripcion">Descripción:</label>
                                                    <textarea
                                                        type="number"
                                                        className="form-control"
                                                        id="descripcion"
                                                        name="descripcion"
                                                        minLength="3"
                                                        maxLength="500"
                                                        placeholder=""
                                                        value={datosModificacion.descripcion}
                                                        onChange={handleChange}
                                                        required
                                                    />
                                                </div>

                                                <div className="form-check">
                                                    <input className="form-check-input" type="checkbox" id="vacunado" name="vacunado" checked={datosModificacion.vacunado} onChange={handleChange} />
                                                    <label className="form-check-label" htmlFor="vacunado">
                                                        Vacunado
                                                    </label>
                                                </div>
                                                <div className="form-check">
                                                    <input className="form-check-input" type="checkbox" id="desparasitado" name="desparasitado" checked={datosModificacion.desparasitado} onChange={handleChange} />
                                                    <label className="form-check-label" htmlFor="desparasitado">
                                                        Desparasitado
                                                    </label>
                                                </div>
                                                <div className="form-check">
                                                    <input className="form-check-input" type="checkbox" id="esterilizado" name="esterilizado" checked={datosModificacion.esterilizado} onChange={handleChange} />
                                                    <label className="form-check-label" htmlFor="esterilizado">
                                                        Esterilizado
                                                    </label>
                                                </div>
                                                <div className="form-check">
                                                    <input className="form-check-input" type="checkbox" id="microchip" name="microchip" checked={datosModificacion.microchip} onChange={handleChange} />
                                                    <label className="form-check-label" htmlFor="microchip">
                                                        Microchip
                                                    </label>
                                                </div>
                                            </div>
                                            <div className="row-extra">
                                                <button className="btn btn-primary" type="submit" >
                                                    Modificar Datos
                                                </button>
                                            </div>
                                        </form>
                                    </div>
                                </div>
                                <div className="accordion-item">
                                    <h2 className="accordion-header">
                                        <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseTwo" aria-expanded="false" aria-controls="collapseTwo">
                                            <strong>Actualizar estado</strong>
                                        </button>
                                    </h2>
                                    <div id="collapseTwo" className="accordion-collapse collapse" data-bs-parent="#accordion">
                                        <div className="accordion-body">
                                            {(mascota.estado === 'ADOPTADO' || mascota.estado === 'ACOGIDO') ?
                                                <p>Esta mascota se encuentra actualmente en una tutela <i className="fa-solid fa-paw"></i></p> :
                                                <>
                                                    <input type="radio" className="btn-check" id="btn-check-1" name="estado" value="NORMAL"
                                                        checked={mascota.estado === 'NORMAL'} onChange={handleCambioEstado} autoComplete="off" />
                                                    <label className="btn" htmlFor="btn-check-1">Disponible</label>
                                                    <input type="radio" className="btn-check" id="btn-check-2" name="estado" value="URGENTE"
                                                        checked={mascota.estado === 'URGENTE'} onChange={handleCambioEstado} autoComplete="off" />
                                                    <label className="btn" htmlFor="btn-check-2">Urgente</label>
                                                    <input type="radio" className="btn-check" id="btn-check-3" name="estado" value="OLVIDADO"
                                                        checked={mascota.estado === 'OLVIDADO'} onChange={handleCambioEstado} autoComplete="off" />
                                                    <label className="btn" htmlFor="btn-check-3">Olvidado</label></>
                                            }
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </>
            ) : (
                <div className="cargando">
                    <p>Cargando información de la mascota...</p>
                    <span className="spinner-border spinner-border-lg me-2" aria-hidden="true"></span>
                </div>
            )}
        </div>
    );
}

export default AnuncioRefugio;