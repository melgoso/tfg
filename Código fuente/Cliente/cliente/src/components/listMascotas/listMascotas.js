import React, { useState, useEffect, memo } from 'react';
import CardMascota from '../cardMascota/cardMascota';
import httpService from '../../utils/httpService';
import './listMascotas.css';

function Mascotas({ listaMascotas }) {
    const [mascotasOriginales, setMascotasOriginales] = useState([]);
    const [mascotasFiltradas, setMascotasFiltradas] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [filtroEstado, setFiltroEstado] = useState('');

    useEffect(() => {
        document.title = "PetPals";
        async function fetchMascotas() {
            try {
                let response;
                if (httpService.isRefugioRole())
                    response = await httpService.get('refugio/' + window.localStorage.getItem('userId') + '/mascotas');
                else
                    response = listaMascotas || await httpService.get('mascota');

                setMascotasOriginales(response);
                setMascotasFiltradas(response);
            } catch (error) {
                console.error(error);
            } finally {
                setCargando(false);
            }
        }

        fetchMascotas();
    }, [listaMascotas]);

    const handleFiltroEstadoChange = (value) => {
        setFiltroEstado(value);
        if (value) {
            const filteredMascotas = mascotasOriginales.filter(mascota => mascota.estado === value);
            setMascotasFiltradas(filteredMascotas);
        } else
            setMascotasFiltradas(mascotasOriginales);
    };

    const filtroEstadoNombres = {
        '': 'Todas', 'NORMAL': 'Disponibles', 'URGENTE': 'Urgente', 'OLVIDADO': 'Olvidado', 'ADOPTADO': 'Adoptadas', 'ACOGIDO': 'Acogidas'
    };

    return (
        <div className='container listmascotas text-center'>
            {httpService.isRefugioRole() && (
                <div className="row filtro-container g-0">
                    <div className='col col-sm-4 col-md-10 col-lg-12 col-xl-12 order-1 m-0 p-0'>
                        {Object.entries(filtroEstadoNombres).map(([key, value]) => (
                            <button key={key} className={`btn btn-outline-secondary ${filtroEstado === key && 'active'}`}
                                onClick={() => handleFiltroEstadoChange(key)}>{value}</button>
                        ))}
                    </div>
                </div>
            )}
            {cargando ? (
                <div className="cargando">
                    <p style={{ marginRight: '10px' }}>Cargando las mascotas disponibles...</p>
                    <span className="spinner-border spinner-border-lg me-2" aria-hidden="true"></span>
                </div>
            ) : (
                mascotasFiltradas.length === 0 ? (
                    <div className="no-mascotas">
                        <p>No hay mascotas disponibles en este momento <i className="fa-regular fa-face-sad-tear"></i></p>
                    </div>
                ) : (
                    <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-lg-4 g-3">
                        {mascotasFiltradas.map(mascota => (
                            <CardMascota
                                key={mascota.id}
                                {...mascota}
                                ubicacion={mascota.ubicacion.replace(/([^,]+), (\d+), ([^,]+), (.+)/, '$1, $4')}
                            />
                        ))}
                    </div>
                )
            )}
        </div>
    );
}

export default memo(Mascotas);