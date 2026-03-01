import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import httpService from '../../utils/httpService';
import { BASE_URL } from '../../config'; 
import Mascotas from '../listMascotas/listMascotas';
import './refugio.css';

function Refugio() {

    // Se recupera el id de la url
    const { id } = useParams();

    const [refugio, setRefugio] = useState({});
    const [error, setError] = useState(null);

    useEffect(() => {
        document.title = refugio.nombre;
    }, [refugio]);

    // Peticion http para recuperar la info del refugio
    useEffect(() => {
        const fetchRefugio = async () => {
            try {
                const response = await httpService.get(`refugio/extended/${id}`);
                setRefugio(response);
            } catch (error) {
                console.error('Error al obtener el refugio:', error);
                setError("El refugio que estás buscando no existe.");
            }
        };
        fetchRefugio();
    }, [id]);

    return (
        <div id="refugio" className="container text-center " >
            {refugio.nombre ? (
                <><div className="row">
                    <div className="col-md-5 order-1" id="col-imagen-refugio">
                        <div id="img-refugio" className="col col-md-12 mx-auto h-100">
                            <img className="img-fluid h-100" src={BASE_URL + "imagen/user/" + refugio.fotoPerfil} alt="Logo del refugio" />
                        </div>
                    </div>
                    <div className="col-md-7 order-2 col info">
                        <div className="row mt-2">
                            <div className="col-md-7 order-1 info_refugio mt-2">
                                <h2 className="nombre_refugio">{refugio.nombre}</h2>
                                <h4 className="ubi"><i className="fa-solid fa-location-dot"></i> {refugio.ubicacion}</h4>

                                <div className="datos_adopciones">
                                    <span className="badge text-bg-info p-2 m-2">{refugio.numAdopciones} adopciones</span>
                                    <span className="badge text-bg-info p-2 m-2">{refugio.numAcogidas} acogidas</span>
                                </div>
                            </div>
                            <div className="col-md-5 order-2 info_refugio mt-2">
                                <h5 className="title-info" >Información de contacto</h5>
                                {Object.entries(refugio.contacto).length > 0 ? (
                                    <ul className="lista-contactos">
                                        {Object.entries(refugio.contacto).map(([red, valor]) => (
                                            <li key={red}>
                                                {red === 'TELEFONO' && <i className="fa-solid fa-phone"></i>}
                                                {red === 'INSTAGRAM' && <i className="fa-brands fa-instagram"></i>}
                                                {red === 'TWITTER' && <i className="fa-brands fa-twitter"></i>}
                                                {red === 'FACEBOOK' && <i className="fa-brands fa-facebook"></i>}
                                                {red === 'GMAIL' && <i className="fa-solid fa-envelope"></i>}
                                                {red === 'PAYPAL' && <i className="fa-brands fa-paypal"></i>}
                                                {red === 'BIZUM' && <i className="fa-solid fa-hand-holding-dollar"></i>}
                                                <span>{valor}</span>
                                            </li>
                                        ))}
                                    </ul>
                                ) : (
                                    <p>No hay información de contacto disponible.</p>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
                    <div className="row mt-5">
                        <h2>Mascotas disponibles </h2>
                        <div className="col colListMascotas col-md-12 order-1 order-md-1">
                            <Mascotas listaMascotas={refugio.mascotas.filter(mascota => mascota.estado !== "ADOPTADO" && mascota.estado !== "ACOGIDO")} />
                        </div>
                    </div></>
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
                            <p>Cargando información del refugio...</p>
                            <span className="spinner-border spinner-border-lg me-2" aria-hidden="true"></span>
                        </div>
                    )}
                </div>
            )}
        </div >
    );
}

export default Refugio;