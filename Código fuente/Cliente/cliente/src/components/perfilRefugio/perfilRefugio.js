import React, { useState, useEffect } from 'react';
import httpService from '../../utils/httpService';
import { redes } from '../../utils/info';
import './perfilRefugio.css';

function PerfilRefugio() {
    // Se recupera el id de la url
    const id = window.localStorage.getItem('userId')

    const [refugio, setRefugio] = useState({
        id: '',
        nombre: '',
        descripcion: '',
        fechaAlta: '',
        nombreResponsable: '',
        dniResponsable: '',
        ubicacion: '',
        contacto: {}
    });
    const [ubi, setUbi] = useState({
        ciudad: '',
        cd: '',
        provincia: '',
        pais: ''
    });
    const [editando, setEditando] = useState(false);
    const [refugioOriginal, setRefugioOriginal] = useState({});
    const [ubiOriginal, setUbiOriginal] = useState({});
    const [message, setMessage] = useState(null);
    const [nuevoContacto, setNuevoContacto] = useState({ red: '', valor: '' });

    // Cambio del titulo de la página
    useEffect(() => {
        document.title = "Refugio " + refugioOriginal.nombre + ": Perfil";
    });

    // Peticion http para recuperar la info del refugio
    useEffect(() => {
        const fetchRefugio = async () => {
            try {
                const response = await httpService.get(`refugio/${id}`);
                setRefugio(response);
                setRefugioOriginal(response);

                // Analizar la ubicación para extraer los componentes
                const ubicacion = response.ubicacion;
                const regex = /([^,]+), (\d+), ([^,]+), (.+)/;
                const matches = ubicacion.match(regex);
                if (matches && matches.length === 5) {
                    // eslint-disable-next-line
                    const [_, ciudad, cd, provincia, pais] = matches;
                    setUbi({ ciudad, cd, provincia, pais });
                    setUbiOriginal({ ciudad, cd, provincia, pais });
                }
            } catch (error) {
                console.error('Error al obtener el refugio:', error);
            }
        };
        fetchRefugio();
    }, [id]);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setRefugio({ ...refugio, [name]: value });
    };

    const handleChangeUbi = (e) => {
        const { name, value } = e.target;
        setUbi(prevState => ({
            ...prevState,
            [name]: value
        }));
    };

    const handleNuevoContactoChange = (e) => {
        const { name, value } = e.target;
        setNuevoContacto(prevState => ({
            ...prevState,
            [name]: value
        }));
    };


    const guardarCambios = async (e) => {

        e.preventDefault();
        refugio.ubicacion = ubi.ciudad + ", " + ubi.cd + ", " + ubi.provincia + ", " + ubi.pais

        try {
            await httpService.put(`refugio`, refugio);
            setMessage("Su perfil ha sido actualizado con éxito.");
            setRefugioOriginal(refugio);
            const ubicacion = refugio.ubicacion;
            const regex = /([^,]+), (\d+), ([^,]+), (.+)/;
            const matches = ubicacion.match(regex);
            if (matches && matches.length === 5) {
                // eslint-disable-next-line
                const [_, ciudad, cd, provincia, pais] = matches;
                setUbiOriginal({ ciudad, cd, provincia, pais });
            }
            setEditando(false);
            window.localStorage.setItem('userName', refugio.nombre)
            setTimeout(() => {
                setMessage(null);
            }, 4000);
        } catch (error) {
            console.log(error)
            setMessage("Ha ocurrido un error intentando actualizar su perfil. " + error.message);
        } finally {
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        }
    };

    const cancelarCambios = async () => {
        setRefugio(refugioOriginal);
        setUbi(ubiOriginal);
        setEditando(false);
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
        setMessage("Operación cancelada.");
        setTimeout(() => {
            setMessage(null);
        }, 4000);
    };

    // Función para filtrar las redes sociales que ya están en uso
    const filterRedesDisponibles = () => {
        const redesDisponibles = Object.values(redes).filter(red => !refugio.contacto.hasOwnProperty(red));
        return redesDisponibles;
    };

    const agregarContacto = () => {
        if (nuevoContacto.red && nuevoContacto.valor) {
            setRefugio(prevState => ({
                ...prevState,
                contacto: {
                    ...prevState.contacto,
                    [nuevoContacto.red]: nuevoContacto.valor
                }
            }));
            setNuevoContacto({ red: '', valor: '' });
        }
    };

    const eliminarContacto = (red) => {
        const { [red]: omit, ...resto } = refugio.contacto;
        setRefugio(prevState => ({
            ...prevState,
            contacto: resto
        }));
    };



    return (
        <div className="wrapper">
            <div className="perfil-container">
                <h3>Mi Refugio</h3>

                {message && <p className="mensaje-info"><strong>{message}</strong></p>}

                <form className="needs-validation" onSubmit={guardarCambios}>
                    <div className="form-floating mb-3">
                        <input
                            type="text"
                            className="form-control"
                            id="nombre"
                            name="nombre"
                            minLength="3"
                            maxLength="20"
                            value={refugio.nombre}
                            onChange={handleInputChange}
                            readOnly={!editando}
                            required
                        />
                        <label htmlFor="nombre">Nombre</label>
                    </div>
                    <div className="form-floating mb-3">
                        <textarea
                            type="text"
                            className="form-control"
                            id="descripcion"
                            name="descripcion"
                            minLength="3"
                            value={refugio.descripcion}
                            onChange={handleInputChange}
                            readOnly={!editando}
                            required
                        />
                        <label htmlFor="descripcion">Descripción</label>
                    </div>
                    <div className="form-floating mb-3">
                        <input
                            type="text"
                            className="form-control"
                            id="fechaAlta"
                            name="fechaAlta"
                            value={refugio.fechaAlta}
                            onChange={handleInputChange}
                            readOnly
                            required
                        />
                        <label htmlFor="fechaAlta">Fecha de Alta</label>
                    </div>
                    <div className="row">
                        <div className="col-md-6">
                            <div className="form-floating mb-3">
                                <input
                                    type="text"
                                    className="form-control"
                                    id="ciudad"
                                    name="ciudad"
                                    minLength="3"
                                    maxLength="20"
                                    value={ubi.ciudad}
                                    onChange={handleChangeUbi}
                                    readOnly={!editando}
                                    required
                                />
                                <label htmlFor="ciudad">Ciudad:</label>
                            </div>
                            <div className="form-floating mb-3">
                                <input
                                    type="text"
                                    className="form-control"
                                    id="provincia"
                                    name="provincia"
                                    minLength="3"
                                    maxLength="20"
                                    value={ubi.provincia}
                                    onChange={handleChangeUbi}
                                    readOnly={!editando}
                                    required
                                />
                                <label htmlFor="provincia">Provincia:</label>
                            </div>
                        </div>

                        <div className="col-md-6">
                            <div className="form-floating mb-3">
                                <input
                                    type="number"
                                    className="form-control"
                                    id="cd"
                                    name="cd"
                                    inputMode="numeric"  // Acepta solo entrada numérica
                                    pattern="\d{0,5}"    // Acepta hasta 6 dígitos
                                    maxLength="5"
                                    value={ubi.cd}
                                    onChange={handleChangeUbi}
                                    readOnly={!editando}
                                    required
                                />
                                <label htmlFor="cd">Código Postal:</label>
                            </div>
                            <div className="form-floating mb-3">
                                <input
                                    type="text"
                                    className="form-control"
                                    id="pais"
                                    name="pais"
                                    minLength="3"
                                    maxLength="20"
                                    value={ubi.pais}
                                    onChange={handleChangeUbi}
                                    readOnly={!editando}
                                    required
                                />
                                <label htmlFor="pais">País:</label>
                            </div>
                        </div>
                    </div>
                    <div className="form-floating mb-3">
                        <input
                            type="text"
                            className="form-control"
                            id="nombreResponsable"
                            name="nombreResponsable"
                            value={refugio.nombreResponsable}
                            onChange={handleInputChange}
                            readOnly={!editando}
                            required
                        />
                        <label htmlFor="nombreResponsable">Nombre del responsable</label>
                    </div>
                    <div className="form-floating mb-3">
                        <input
                            type="text"
                            className="form-control"
                            id="dniResponsable"
                            name="dniResponsable"
                            value={refugio.dniResponsable}
                            onChange={handleInputChange}
                            readOnly={!editando}
                            required
                        />
                        <label htmlFor="dniResponsable">DNI del responsable</label>
                    </div>

                    <div className="form-floating mb-3">
                        <h5>Contacto:</h5>
                        {Object.keys(refugio.contacto).length === 0 ? (
                            <p>No hay contactos registrados.</p>
                        ) : (
                            <ul>
                                {Object.entries(refugio.contacto).map(([red, valor]) => (
                                    <li key={red}>
                                        <strong>{red.charAt(0).toUpperCase() + red.slice(1).toLowerCase()}:</strong> {valor}
                                        {editando && (
                                            <button type="button" id="btn-eliminar-red"
                                                className="btn btn-sm btn-danger ms-2" onClick={() => eliminarContacto(red)}>
                                                <i className="fa-solid fa-xmark"></i>
                                            </button>
                                        )}
                                    </li>
                                ))}
                            </ul>
                        )}
                    </div>



                    {editando && (
                        <>
                            <h6>Añadir contactos:</h6>
                            <div className="form-floating mb-3">

                                <select
                                    className="form-select"
                                    id="red"
                                    name="red"
                                    value={nuevoContacto.red}
                                    onChange={handleNuevoContactoChange}
                                >
                                    <option value="">Seleccionar Red</option>
                                    {filterRedesDisponibles().map(red => (
                                        <option key={red} value={red}>{red.charAt(0).toUpperCase() + red.slice(1).toLowerCase()}</option>
                                    ))}
                                </select>
                                <label htmlFor="red">Red:</label>
                            </div>
                            <div className="form-floating mb-3">
                                <input
                                    type="text"
                                    className="form-control"
                                    id="valor"
                                    name="valor"
                                    maxLength="100"
                                    value={nuevoContacto.valor}
                                    onChange={handleNuevoContactoChange} />
                                <label htmlFor="valor">Contacto:</label>
                                <button type="button" onClick={agregarContacto} className="btn btn-secondary btn-sm mt-3">
                                    Agregar Contacto
                                </button>
                            </div>
                        </>
                    )}

                    <div className="buttons-container">
                        {editando ? (
                            <div>
                                <button type="submit" className="btn btn-primary">
                                    Guardar Cambios
                                </button>
                                <button className="btn btn-danger" onClick={cancelarCambios}>Cancelar</button>
                            </div>
                        ) : (
                            <button className="btn btn-secondary" onClick={() => setEditando(true)}>Editar</button>
                        )}
                    </div>
                </form>
            </div >
        </div >
    );
}

export default PerfilRefugio;
