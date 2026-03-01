import React from 'react';
import { Link } from 'react-router-dom';
import { BASE_URL } from '../../config'; 
import './cardRefugio.css';

function CardRefugio(props) {
    const id = props.id;
    const nombre = props.nombre;
    const ubicacion = props.ubicacion
    const fotoPerfil = props.fotoPerfil

    return (
        <div className="col-md-4 col-sm-6 col-12">
            <Link to={`/refugio/${id}`} className="custom-link">
                <div className="refugio">
                    <img src={BASE_URL + "imagen/user/" + fotoPerfil} className="img-card-refugio" alt="FotoRefugio" />
                    <div className="info">
                        <div className="nombre">{nombre}</div>
                        <div className="location">
                            <i className="fa-solid fa-location-dot"></i> {ubicacion}
                        </div>
                    </div>
                </div>
            </Link>
        </div >
    );
}

export default CardRefugio;