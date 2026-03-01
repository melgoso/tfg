import { Link } from 'react-router-dom';
import './cardMascota.css';
import { BASE_URL } from '../../config'; 

const estadoInfo = {
    NORMAL: { icono: 'far fa-smile', mensaje: 'Disponible' },
    OLVIDADO: { icono: 'far fa-meh', mensaje: 'Olvidado' },
    URGENTE: { icono: 'far fa-frown', mensaje: 'Urgente' },
    ADOPTADO: { icono: 'far fa-laugh-beam', mensaje: 'Adoptado' },
    ACOGIDO: { icono: 'far fa-laugh-beam', mensaje: 'Acogido' }
};

const CardMascota = ({ id, nombre, sexo, estado, fotos, ubicacion }) => {

    const info = estadoInfo[estado] || { icono: '', mensaje: '' };

    return (
        <div className="card-mascota col-lg-3 col-md-4 col-sm-6 col-12 mb-4">
            <Link to={`/anuncio/${id}`} className="custom-link">
                <div className="card">
                    <div className="row g-0">
                        <div className="img-mascota col-lg-6">
                            <img
                                src={BASE_URL + "imagen/mascota/" + fotos[0]}
                                className="img-fluid masc"
                                alt="Mascota"
                            />
                        </div>
                        <div className="col-lg-6">
                            <div className="card-body">
                                <div className="card-title">
                                    <span className='nombre-mascota-card'>{nombre}</span>
                                    <span className="span-sexo">{sexo === 'HEMBRA' ?
                                        (<i className="fa fa-venus fa-sm" aria-hidden="true"></i>) :
                                        (<i className="fa fa-mars fa-sm" aria-hidden="true"></i>)}</span>
                                </div>
                                <div className="card-text">
                                    <span className="estado-mascota">
                                        {info.icono && <i className={info.icono}></i>}
                                        {info.mensaje && ` ${info.mensaje}`}
                                    </span>
                                    <br />
                                    <span className="ubicacion"><i className="fas fa-location-dot"></i>&nbsp;&nbsp;{ubicacion}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </Link>
        </div>
    );
}

export default CardMascota;
