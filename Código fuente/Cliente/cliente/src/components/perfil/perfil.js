import React, { useState, useEffect } from 'react';
import httpService from '../../utils/httpService';
import './perfil.css';

function Perfil() {
    // Se recupera el id de la url
    const  id  =  window.localStorage.getItem('userId')

    const [usuario, setUsuario] = useState({
        id: '',
        nombre: '',
        apellidos: '',
        edad: '',
        ubicacion: ''
    });
    const [ubi, setUbi] = useState({
        ciudad: '',
        cd: '',
        provincia: '',
        pais: ''
    });
    const [editando, setEditando] = useState(false);
    const [usuarioOriginal, setUsuarioOriginal] = useState({});
    const [ubiOriginal, setUbiOriginal] = useState({});
    const [message, setMessage] = useState(null);

    // Cambio del titulo de la página
    useEffect(() => {
        document.title = usuarioOriginal.nombre + ": Perfil";
    });

    // Peticion http para recuperar la info del usuario
    useEffect(() => {
        const fetchUsuario = async () => {
            try {
                const response = await httpService.get(`usuario/${id}`);
                setUsuario(response);
                setUsuarioOriginal(response);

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
                console.error('Error al obtener el usuario:', error);
            }
        };
        fetchUsuario();
    }, [id]);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setUsuario({ ...usuario, [name]: value });
    };

    const handleChangeUbi = (e) => {
        const { name, value } = e.target;

        setUbi(prevState => ({
            ...prevState,
            [name]: value
        }));
    };

    const guardarCambios = async (e) => {
        e.preventDefault(); // Evita la recarga de la página

        usuario.ubicacion = ubi.ciudad + ", " + ubi.cd + ", " + ubi.provincia + ", " + ubi.pais

        try {
            await httpService.put(`usuario`, usuario);
            setMessage("Su perfil ha sido actualizado con éxito.");
            setUsuarioOriginal(usuario);
            const ubicacion = usuario.ubicacion;
            const regex = /([^,]+), (\d+), ([^,]+), (.+)/;
            const matches = ubicacion.match(regex);
            if (matches && matches.length === 5) {
                // eslint-disable-next-line
                const [_, ciudad, cd, provincia, pais] = matches;
                setUbiOriginal({ ciudad, cd, provincia, pais });
            }
            setEditando(false);
            window.localStorage.setItem('userName', usuario.nombre);
            setTimeout(() => {
                setMessage(null);
            }, 4000);
        } catch (error) {
            console.log(error)
            setMessage("Ha ocurrido un error intentando actualizar su perfil. Inténtelo de nuevo.");
        }
    };

    const cancelarCambios = async () => {
        setUsuario(usuarioOriginal);
        setUbi(ubiOriginal);
        setEditando(false);
        setMessage("Operación cancelada.");
        setTimeout(() => {
            setMessage(null);
        }, 4000);
    };

    return (
        <div className="wrapper">
            <div className="perfil-container">
                <h3>Mi perfil</h3>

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
                            value={usuario.nombre}
                            onChange={handleInputChange}
                            readOnly={!editando}
                            required
                        />
                        <label htmlFor="nombre">Nombre</label>
                    </div>
                    <div className="form-floating mb-3">
                        <input
                            type="text"
                            className="form-control"
                            id="apellidos"
                            name="apellidos"
                            minLength="3"
                            maxLength="30"
                            value={usuario.apellidos}
                            onChange={handleInputChange}
                            readOnly={!editando}
                            required
                        />
                        <label htmlFor="apellidos">Apellidos</label>
                    </div>
                    <div className="form-floating mb-3">
                        <input
                            type="number"
                            className="form-control"
                            id="edad"
                            name="edad"
                            min="18"
                            max="100"
                            value={usuario.edad}
                            onChange={handleInputChange}
                            readOnly={!editando}
                            required
                        />
                        <label htmlFor="edad">Edad</label>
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
            </div>
        </div>
    );
}

export default Perfil;
