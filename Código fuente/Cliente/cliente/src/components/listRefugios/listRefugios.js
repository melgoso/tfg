import CardRefugio from '../cardRefugio/cardRefugio';
import React, { useState, useEffect } from 'react';
import httpService from '../../utils/httpService';
import './listRefugios.css';

function Refugios() {

  const [refugios, setRefugios] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [busqueda, setBusqueda] = useState('');
  const [refugiosFiltrados, setRefugiosFiltrados] = useState([]);

  useEffect(() => {

    document.title = "Refugios";
    const fetchRefugios = async () => {
      try {
        const response = await httpService.get('refugio');
        setRefugios(response);
        setRefugiosFiltrados(response);
        setCargando(false);
      } catch (error) {
        console.error('Error al obtener los refugios:', error);
      }
    };
    fetchRefugios();
  }, []);

  useEffect(() => {

    if (refugios && refugios.length > 0) {
      const refugiosFiltrados = refugios.filter(refugio =>
        refugio.nombre.toLowerCase().includes(busqueda.toLowerCase())
      );
      setRefugiosFiltrados(refugiosFiltrados);
    }

  }, [busqueda, refugios]);

  const handleBusquedaChange = (event) => {
    setBusqueda(event.target.value);
  };

  return (
    <div id="refugios" className="container text-center">
      <p>Filtrar por nombre de refugio:</p>
      <div id="div-busqueda-refugio" className="d-flex justify-content-center mb-3">
        <input
          id="input-busqueda-refugios"
          type="text"
          className="form-control"
          placeholder="Introduce un nombre"
          value={busqueda}
          onChange={handleBusquedaChange}
        />
      </div>
      {cargando ? (
        <div className="cargando">
          <p>Cargando los refugios...</p>
          <span className="spinner-border spinner-border-lg me-2" aria-hidden="true"></span>
        </div>
      ) : (<>
        {refugiosFiltrados.length === 0 ? (
          <div className="no-mascotas">
            <p> No hay refugios disponibles en este momento <i className="fa-regular fa-face-sad-tear"></i></p>
          </div>
        ) : (
          <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 g-3">
            {refugiosFiltrados.map(refugio => (
              <CardRefugio
                key={refugio.id}
                id={refugio.id}
                nombre={refugio.nombre}
                ubicacion={refugio.ubicacion}
                fotoPerfil={refugio.fotoPerfil} />
            ))}
          </div>
        )}
      </>
      )}
    </div >
  );
}

export default Refugios;
