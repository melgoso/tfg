package petpals.service.tutela;

import jakarta.validation.Valid;
import petpals.exceptions.EntityNotFoundException;
import petpals.exceptions.RepositoryException;
import petpals.modelo.Peticion;
import petpals.modelo.Tutela;

public interface IServicioTutela {

	Tutela aceptarPeticion(String peticionId) throws RepositoryException, EntityNotFoundException, IllegalArgumentException;

	Tutela getTutela(String id) throws RepositoryException, EntityNotFoundException;

	boolean finalizarTutela(String idTutela) throws RepositoryException, EntityNotFoundException;

	void deleteTutelaByMascotaId(String idTutela) throws RepositoryException, EntityNotFoundException;
	
	Peticion registrarPeticion(@Valid Peticion peticion) throws RepositoryException, EntityNotFoundException;

}
