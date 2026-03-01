import React, { useEffect, useState } from 'react';
import httpService from '../../utils/httpService';
import './busquedaAvanzada.css';
import Mascotas from '../listMascotas/listMascotas';
import { especies, paises } from '../../utils/info';

function Busqueda() {

  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState(null);
  const [resultadoBusqueda, setResultadoBusqueda] = useState(null);

  useEffect(() => {
    document.title = "Búsqueda Avanzada";
  }, []);

  const handleBusqueda = async (e) => {
    e.preventDefault();
    setCargando(true);
    setError(null);

    const especie = e.target.elements.especie.value;
    const estado = e.target.elements.estado.value;
    const tamaño = e.target.elements.tamano.value;
    const nombreRefugio = e.target.elements.nombreRefugio.value;
    const sexo = e.target.elements.sexo.value;
    const pais = e.target.elements.pais.value;

    const params = {};

    // Se agregan parámetros a params solo si no son "Indiferente"
    if (especie !== "INDIFERENTE")
      params.especie = especie;
    if (estado !== "INDIFERENTE")
      params.estado = estado;
    if (tamaño !== "INDIFERENTE")
      params.tamaño = tamaño;
    if (nombreRefugio !== "")
      params.nombreRefugio = nombreRefugio;
    if (sexo !== "INDIFERENTE")
      params.sexo = sexo;
    if (pais !== "INDIFERENTE")
      params.pais = pais;

    let url = "mascota?";
    Object.keys(params).forEach(key => {
      url += `${key}=${params[key]}&`;
    });
    // Eliminar el último "&"
    url = url.slice(0, -1);

    try {
      const response = await httpService.get(url);
      if (response === "")
        setResultadoBusqueda([]);
      else
        setResultadoBusqueda(response);
    } catch (error) {
      setError(error.message);
    } finally {
      setCargando(false);
    }
  };

  const handleReestablecerValores = () => {
    const inputs = document.querySelectorAll('input');
    inputs.forEach(input => {
      input.value = '';
    });

    const selectores = document.querySelectorAll('select');
    selectores.forEach(selector => {
      selector.value = 'INDIFERENTE';
    });
  }

  return (
    <div className="container busqueda">
      <div className="search-container">
        <form id="searchForm" onSubmit={handleBusqueda}>
          <div className='row'>

            <div className="col-md-4 order-1 order-md-1">
              <div className="form-group busqueda">
                <label htmlFor="especie">Especie:</label>
                <select id="especie" name="especie" className="form-select" defaultValue="INDIFERENTE">
                  <option value="INDIFERENTE">Indiferente</option>
                  {especies.map((especie, index) => (
                    <option key={index} value={especie}>{especie}</option>
                  ))}
                </select>

              </div>
              <div className="form-group busqueda">
                <label htmlFor="estado">Estado:</label>
                <button type="button" id="popover-tamano" className="btn btn-secondary"
                  data-bs-toggle="modal" data-bs-target="#info-estado">
                  <i className="fa-solid fa-circle-question"></i>
                </button>
                <select id="estado" name="estado" className="form-select" defaultValue="INDIFERENTE">
                  <option value="INDIFERENTE">Indiferente</option>
                  <option value="NORMAL">Disponible</option>
                  <option value="URGENTE">Urgente</option>
                  <option value="OLVIDADO">Olvidado</option>
                </select>
              </div>
            </div>

            <div className="col-md-4 order-2 order-md-2">
              <div className="form-group busqueda">
                <label htmlFor="tamano">Tamaño:</label>
                <button type="button" id="popover-tamano" className="btn btn-secondary"
                  data-bs-toggle="modal" data-bs-target="#info-tamano">
                  <i className="fa-solid fa-circle-question"></i>
                </button>
                <select type="text" id="tamano" name="tamaño" className="form-select" defaultValue="INDIFERENTE">
                  <option value="INDIFERENTE">Indiferente</option>
                  <option value="MINIATURA">Miniatura</option>
                  <option value="PEQUENO">Pequeño</option>
                  <option value="MEDIANO">Mediano</option>
                  <option value="GRANDE">Grande</option>
                  <option value="GIGANTE">Gigante</option>
                </select>
              </div>
              <div className="form-group busqueda">
                <label htmlFor="nombreRefugio">Nombre del Refugio:</label>
                <input type="text" id="nombreRefugio" name="nombreRefugio" className="form-control" />
              </div>
            </div>

            <div className="col-md-4 order-3 order-md-3">
              <div className="form-group busqueda">
                <label htmlFor="sexo">Sexo:</label>
                <select id="sexo" name="sexo" className="form-select" defaultValue="INDIFERENTE">
                  <option value="INDIFERENTE">Indiferente</option>
                  <option value="MACHO">Macho</option>
                  <option value="HEMBRA">Hembra</option>
                </select>
              </div>
              <div className="form-group boton busqueda">
                <label htmlFor="pais">País:</label>
                <select id="pais" name="pais" className="form-select" defaultValue="INDIFERENTE">
                  <option value="INDIFERENTE">Indiferente</option>
                  {paises.map((pais, index) => (
                    <option key={index} value={pais}>{pais}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <div className='row'>
            <div className="col-md-4 order-4 order-md-4">
              <button type="submit" className="btn btn-primary busqueda">Buscar</button>
              <button type="button" className="btn btn-primary reestablecer" onClick={handleReestablecerValores}>Reestablecer valores</button>
            </div>
          </div>
        </form>
      </div>
      <div id="results" className="results">
        {error && <p className="error-message">{error}</p>}
        {cargando ?
          <span className="spinner-border spinner-border-lg me-2" aria-hidden="true"></span>
          :
          resultadoBusqueda && <Mascotas listaMascotas={resultadoBusqueda} />
        }
      </div>

      {/*MODAL PARA LA INFO DEL TAMAÑO*/}
      <div className="modal fade" id="info-tamano" tabIndex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-header">
              <h1 className="modal-title fs-5" id="exampleModalLabel"><strong>Información acerca de los tamaños</strong></h1>
              <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <div className="modal-body" data-bs-html="true">
              <strong>Miniatura</strong>: Menor a 5 kg<br />
              <strong>Pequeño</strong>: 5 - 10 kg<br />
              <strong>Mediano</strong>: 10 - 25 kg<br />
              <strong>Grande</strong>: 25 - 45 kg<br />
              <strong>Gigante</strong>: Más de 45 kg
            </div>
          </div>
        </div>
      </div>

      {/*MODAL PARA LA INFO DEL ESTADO*/}
      <div className="modal fade" id="info-estado" tabIndex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-header">
              <h1 className="modal-title fs-5" id="exampleModalLabel"><strong>Información acerca del estado</strong></h1>
              <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <div className="modal-body" data-bs-html="true">
              <strong>Disponible</strong>: Buen estado<br />
              <strong>Urgente</strong>: Necesita una familia cuanto antes<br />
              <strong>Olvidado</strong>: Lleva más de 1 año en un refugio
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Busqueda;