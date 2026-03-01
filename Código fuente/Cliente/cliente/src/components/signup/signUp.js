import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import httpService from '../../utils/httpService';
import { paises } from '../../utils/info';
import './signUp.css';

function SignUp() {
    const [formData, setFormData] = useState({
        nombre: '',
        apellidos: '',
        edad: '',
        email: '',
        ubicacion: '',
        contrasena: '',
        fotoPerfil: ''
    });
    const [ubi, setUbi] = useState({
        ciudad: '',
        cd: '',
        provincia: '',
        pais: ''
    });
    const [message, setMessage] = useState(null);
    const [showPassword, setShowPassword] = useState(false);
    const [selectedFiles, setSelectedFiles] = useState('');

    useEffect(() => {
        document.title = "Regístrate";
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    }, []);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prevState => ({
            ...prevState,
            [name]: value
        }));
    };

    const handleChangeUbi = (e) => {
        const { name, value } = e.target;

        setUbi(prevState => ({
            ...prevState,
            [name]: value
        }));
    };

    const handleSignUp = async (e) => {
        e.preventDefault();
        document.getElementById('loading-spinner').style.display = 'block';

        if (document.getElementById('confirmContrasena').value !== formData.contrasena) {
            setMessage("Las contraseñas no coinciden, por favor, revísalas.");
            document.getElementById('loading-spinner').style.display = 'none';
            return;
        }

        formData.ubicacion = ubi.ciudad + ", " + ubi.cd + ", " + ubi.provincia + ", " + ubi.pais

        try {
            const formDataToSend = new FormData();

            formData.fotoPerfil = ''

            Object.entries(formData).forEach(([key, value]) => {
                formDataToSend.append(key, value);
            });

            if (selectedFiles !== '')
                formDataToSend.append('fotoPerfilUser', selectedFiles);

            await httpService.post("usuario/signup", formDataToSend);
            setMessage(null);
            setSelectedFiles([]);
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
            setMessage("¡Has sido registrado con éxito! Te redirigiremos a la página de inicio de sesión.");
            setTimeout(() => {
                window.location.href = '/login';
            }, 3000); // Redirigir después de 4seg
        } catch (error) {
            document.getElementById('loading-spinner').style.display = 'none';
            setMessage(error.message);
        } finally {
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        }

    };

    const togglePasswordVisibility = () => {
        setShowPassword(!showPassword);
    };

    return (
        <div className="signUpDiv">
            <form className="form-signup" onSubmit={handleSignUp}>
                <div className="title">
                    <h2>Regístrate</h2>
                    <div id="loading-spinner"></div>
                </div>

                {message && <p><strong>{message}</strong></p>}

                <div className="row form-signup">

                    <div className="col-md-6 order-1 order-md-1">
                        <div className="form-group">
                            <label htmlFor="nombre">Nombre:</label>
                            <input
                                type="text"
                                className="form-control"
                                id="nombre"
                                name="nombre"
                                minLength="3"
                                maxLength="20"
                                placeholder="Entre 3 y 20 caracteres."
                                value={formData.nombre}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="apellidos">Apellidos:</label>
                            <input
                                type="text"
                                className="form-control"
                                id="apellidos"
                                name="apellidos"
                                minLength="3"
                                maxLength="30"
                                placeholder="Entre 3 y 30 caracteres."
                                value={formData.apellidos}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="edad">Edad:</label>
                            <input
                                type="number"
                                className="form-control"
                                id="edad"
                                name="edad"
                                min="18"
                                max="100"
                                placeholder="Mín. 18 años"
                                value={formData.edad}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="email">Email:</label>
                            <input
                                type="email"
                                className="form-control"
                                id="email"
                                name="email"
                                value={formData.email}
                                placeholder='example@gmail.com'
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="mb-4">
                            <label htmlFor="fotoPerfil" className="form-label">Selecciona una foto de perfil:</label>
                            <input
                                className="form-control"
                                type="file"
                                id="fotoPerfil"
                                accept=".jpg"
                                onChange={(e) => { setSelectedFiles(e.target.files[0]); }}
                            />
                        </div>
                    </div>

                    <div className="col-md-6 order-2 order-md-2">
                        <div className="row">
                            <div className="col-md-6">
                                <div className="form-group">
                                    <label htmlFor="ciudad">Ciudad:</label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        id="ciudad"
                                        name="ciudad"
                                        minLength="3"
                                        maxLength="20"
                                        value={ubi.ciudad}
                                        onChange={handleChangeUbi}
                                        required
                                    />
                                </div>
                                <div className="form-group">
                                    <label htmlFor="provincia">Provincia:</label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        id="provincia"
                                        name="provincia"
                                        minLength="3"
                                        maxLength="20"
                                        value={ubi.provincia}
                                        onChange={handleChangeUbi}
                                        required
                                    />
                                </div>
                            </div>

                            <div className="col-md-6">
                                <div className="form-group">
                                    <label htmlFor="cd">Código Postal:</label>
                                    <input
                                        type="number"
                                        className="form-control"
                                        id="cd"
                                        name="cd"
                                        inputMode="numeric"  // Acepta solo entrada numérica
                                        pattern="\d{0,6}"    // Acepta hasta 6 dígitos
                                        maxLength="6"
                                        value={ubi.cd}
                                        onChange={handleChangeUbi}
                                        required
                                    />
                                </div>
                                <div className="form-group">
                                    <label htmlFor="pais">País:</label>
                                    <select
                                        id="pais"
                                        name="pais"
                                        className="form-select"
                                        required
                                        value={ubi.pais}
                                        onChange={handleChangeUbi}>
                                        <option value=""></option>
                                        {paises.map((pais, index) => (
                                            <option key={index} value={pais}>{pais}</option>
                                        ))}
                                    </select>
                                </div>
                            </div>
                        </div>

                        <div className="form-group">
                            <label htmlFor="password">Contraseña:</label>
                            <div className="password-input">
                                <input
                                    type={showPassword ? "text" : "password"}
                                    className="form-control"
                                    id="contrasena"
                                    name="contrasena"
                                    minLength="5"
                                    placeholder="Nueva contraseña."
                                    value={formData.contrasena}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                        </div>

                        <div className="form-group">
                            <input
                                type={showPassword ? "text" : "password"}
                                className="form-control"
                                id="confirmContrasena"
                                name="confirmContrasena"
                                minLength="5"
                                placeholder="Confirma la contraseña."
                                required
                            />
                        </div>

                        <button type="button" className="btn btn-outline-dark btn-sm" onClick={togglePasswordVisibility}>
                            <i id="iconPassword" className={showPassword ? "fas fa-eye-slash" : "fas fa-eye"}></i>
                        </button>
                    </div>
                </div>

                <div className="row-extra">
                    <button className="signup-button" type="submit" >
                        Regístrarse
                    </button>
                </div>

                <div className="row-extra">
                    ¿Ya tienes cuenta?&nbsp;<Link to="/login" className="link-signup"> Inicia sesión </Link>&nbsp;para acceder a PetPals.
                </div>

                <div className="row-extra">
                    ¿Quieres dar de alta un refugio? Regístra tu refugio <Link to="/signup-refugio" className="link-signup">&nbsp;aquí.</Link>
                </div>
            </form>
        </div>
    );
}

export default SignUp;
