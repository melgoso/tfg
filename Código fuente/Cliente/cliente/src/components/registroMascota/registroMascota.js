import React, { useEffect, useState } from 'react';
import httpService from '../../utils/httpService';
import { especies } from '../../utils/info';
import './registroMascota.css';

function RegistroMascota() {
    const initialState = {
        nombre: '',
        especie: '',
        raza: '',
        edad: 0,
        sexo: 'HEMBRA',
        peso: 0,
        descripcion: '',
        estado: 'NORMAL',
        vacunado: false,
        desparasitado: false,
        esterilizado: false,
        microchip: false,
        idRefugio: window.localStorage.getItem('userId'),
        fotos: []
    };

    const [formData, setFormData] = useState(initialState);
    const [message, setMessage] = useState(null);
    const [selectedFiles, setSelectedFiles] = useState([]);

    const MAX_FILES = 6;
    const ALLOWED_FORMATS = ['image/jpeg', 'image/jpg'];

    useEffect(() => {
        document.title = "Regístra una mascota";
    }, []);

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;

        if (type === 'radio' && name === 'sexo') {
            setFormData(prevState => ({
                ...prevState,
                sexo: value
            }));
        } else if (type === 'checkbox') {
            setFormData(prevState => ({
                ...prevState,
                [name]: checked
            }));
        } else {
            setFormData(prevState => ({
                ...prevState,
                [name]: value
            }));
        }
    };

    const handleRegistro = async (e) => {
        e.preventDefault();
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
        try {
            const formDataToSend = new FormData();

            formData.fotos = []

            Object.entries(formData).forEach(([key, value]) => {
                formDataToSend.append(key, value);
            });

            if (selectedFiles.length > 0)
                selectedFiles.forEach(file => {
                    formDataToSend.append('fotosMascota', file);
                });

            await httpService.post("mascota", formDataToSend);
            setMessage("¡Mascota registrada!");
            setFormData(initialState);
            setSelectedFiles([]);
        } catch (error) {
            console.log(error)
            setMessage(error.message);
        } finally {
            setTimeout(() => {
                setMessage(null);
            }, 4000);
        }
    };

    const handleUploadImages = (e) => {
        setSelectedFiles([]);
        const files = Array.from(e.target.files);
        const validFiles = files.filter(file => ALLOWED_FORMATS.includes(file.type));

        if (validFiles.length > MAX_FILES) {
            alert(`Solo se pueden subir un máximo de ${MAX_FILES} archivos.`);
            e.target.value = null;
            setSelectedFiles([]);
            return;
        }

        for (const file of validFiles) {
            comprobarDimensiones(file)
                .then(result => {
                    if (!result) {
                        alert("La imagen " + file.name + " no cumple con el tamaño mínimo de 1000x650 píxeles.");
                        e.target.value = null;
                        setSelectedFiles([]);
                        return;
                    }
                })
                .catch(error => {
                    alert("Error al cargar la imagen");
                });
        };

        setSelectedFiles(validFiles);
    }

    function comprobarDimensiones(file) {
        return new Promise((resolve, reject) => {
            const image = new Image();
            image.src = URL.createObjectURL(file);
            image.onload = function () {
                if (image.width < 1000 || image.height < 650)
                    resolve(false);
                else
                    resolve(true);
            };
            image.onerror = function () {
                reject(new Error('Error al cargar la imagen.'));
            };
        });
    }


    return (
        <div className="registro-mascota">
            <form onSubmit={handleRegistro} className='form-registro'>
                <div className="title">
                    <h2>Regístra una nueva mascota</h2>
                </div>

                {message && <h5 className="message">{message}</h5>}

                <div className="form-floating mb-3">
                    <input
                        type="text"
                        className="form-control"
                        id="nombre"
                        name="nombre"
                        minLength="3"
                        maxLength="20"
                        placeholder="Nombre de la mascota"
                        value={formData.nombre}
                        onChange={handleChange}
                        required
                    />
                    <label htmlFor="nombre">Nombre</label>
                </div>

                <div className="form-floating mb-3">
                    <select
                        className="form-select"
                        id="especie"
                        name="especie"
                        aria-label="Especie de Mascota"
                        value={formData.especie}
                        onChange={handleChange}
                        required
                    >
                        <option value="">Selecciona una especie</option>
                        {especies.map((especie, index) => (
                            <option key={index} value={especie}>
                                {especie}
                            </option>
                        ))}
                    </select>
                    <label htmlFor="especie">Especie</label>
                </div>

                <div className="form-floating mb-3">
                    <input
                        type="text"
                        className="form-control"
                        id="raza"
                        name="raza"
                        minLength="3"
                        maxLength="20"
                        placeholder="Raza de la mascota"
                        value={formData.raza}
                        onChange={handleChange}
                        required
                    />
                    <label htmlFor="raza">Raza</label>
                </div>

                <div className="form-floating mb-3">
                    <input
                        type="number"
                        className="form-control"
                        id="edad"
                        name="edad"
                        placeholder="Edad de la mascota"
                        value={formData.edad}
                        min="0"
                        max="100"
                        onChange={handleChange}
                        required
                    />
                    <label htmlFor="edad">Edad</label>
                </div>

                <div className="form-group">
                    <label htmlFor="sexo">Sexo</label>
                    <br></br>
                    <input type="radio" className="btn-check" name="sexo" id="HEMBRA" autoComplete="off" value="HEMBRA"
                        checked={formData.sexo === 'HEMBRA'} onChange={handleChange} />
                    <label className="btn" htmlFor="HEMBRA">Hembra</label>

                    <input type="radio" className="btn-check" name="sexo" id="MACHO" autoComplete="off" value="MACHO"
                        checked={formData.sexo === 'MACHO'} onChange={handleChange} />
                    <label className="btn" htmlFor="MACHO">Macho</label>

                    <input type="radio" className="btn-check" name="sexo" id="SIN_IDENTIFICAR" autoComplete="off" value="SIN_IDENTIFICAR"
                        checked={formData.sexo === 'SIN_IDENTIFICAR'} onChange={handleChange} />
                    <label className="btn" htmlFor="SIN_IDENTIFICAR">Sin identificar</label>
                </div>


                <div className="form-group">
                    <label htmlFor="peso" className="form-label">Peso: {formData.peso} kg</label>
                    <input type="range" className="form-range" min="0" max="100" step="0.5" id="peso"
                        name="peso" value={formData.peso} onChange={handleChange} required></input>
                </div>

                <div className="form-floating mb-3">
                    <textarea
                        type="number"
                        className="form-control"
                        id="descripcion"
                        name="descripcion"
                        minLength="3"
                        placeholder="Descríbe a la mascota con un mínimo de 30 caracteres."
                        value={formData.descripcion}
                        onChange={handleChange}
                        required
                    />
                    <label htmlFor="descripcion">Descripción</label>
                </div>

                <div className="form-floating mb-3 estado">
                    <select id="estado" name="estado" className="form-select" onChange={handleChange} value={formData.estado}>
                        <option value="NORMAL">Disponible</option>
                        <option value="URGENTE">Urgente</option>
                        <option value="OLVIDADO">Olvidado</option>
                    </select>
                    <label htmlFor="estado">Estado</label>
                </div>

                <label className="mb-1">Marque los requisitos que cumpla el animal:</label>
                <div className="form-check mb-3 mt-1">
                    <input className="form-check-input" type="checkbox" id="vacunado" name="vacunado" checked={formData.vacunado} onChange={handleChange} />
                    <label className="form-check-label" htmlFor="vacunado">
                        Vacunado
                    </label>
                </div>
                <div className="form-check mb-3">
                    <input className="form-check-input" type="checkbox" id="desparasitado" name="desparasitado" checked={formData.desparasitado} onChange={handleChange} />
                    <label className="form-check-label" htmlFor="desparasitado">
                        Desparasitado
                    </label>
                </div>
                <div className="form-check mb-3">
                    <input className="form-check-input" type="checkbox" id="esterilizado" name="esterilizado" checked={formData.esterilizado} onChange={handleChange} />
                    <label className="form-check-label" htmlFor="esterilizado">
                        Esterilizado
                    </label>
                </div>
                <div className="form-check mb-3">
                    <input className="form-check-input" type="checkbox" id="microchip" name="microchip" checked={formData.microchip} onChange={handleChange} />
                    <label className="form-check-label" htmlFor="microchip">
                        Microchip
                    </label>
                </div>

                <div className="mb-4">
                    <label htmlFor="formFileMultiple" className="form-label">Suba las fotos de animal (máximo 6, formato JPG)</label>
                    <input
                        className="form-control"
                        type="file"
                        id="formFileMultiple"
                        multiple
                        accept=".jpg"
                        onChange={handleUploadImages}
                    />
                </div>

                {selectedFiles.length > 0 && (
                    <div className="mb-2">
                        <p>Archivos seleccionados:</p>
                        <div className="thumbnails-container">
                            {selectedFiles.map((file, index) => (
                                <div key={index} className="thumbnail-container">
                                    <img src={URL.createObjectURL(file)} className="img-thumbnail preview-fotos-mascotas" alt={`Thumbnail ${index}`} />
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                <div className="row-extra">
                    <button className="btn btn-primary" type="submit" >
                        Regístrar Mascota
                    </button>
                </div>
            </form>
        </div>
    );
}

export default RegistroMascota;