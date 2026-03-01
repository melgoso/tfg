package petpals.service.tutela;

import java.time.LocalDate;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.stereotype.Service;

import petpals.exceptions.EntityNotFoundException;
import petpals.exceptions.RepositoryException;
import petpals.modelo.Peticion;
import petpals.modelo.TipoTutela;
import petpals.modelo.Tutela;
import petpals.repository.RepositorioPeticion;
import petpals.repository.RepositorioTutela;
import petpals.service.mascota.IServicioMascota;
import petpals.service.usuario.IServicioUsuario;

@Service
public class ServicioTutela implements IServicioTutela {

	@Autowired
	private RepositorioTutela repositorio;
	@Autowired
	private RepositorioPeticion repoPeticion;
	@Autowired
	private IServicioUsuario servicioUsuario;
	@Autowired
	private IServicioMascota servicioMascota;
	private final static String INVALID_ID_MESSAGE = "el id proporcionado no es válido, no debe ser nulo o estar en blanco.";

	@PreAuthorize("@auth.isRefugioAuthorizedByPeticionId(#peticionId)")
	public Tutela aceptarPeticion(String peticionId)
			throws RepositoryException, EntityNotFoundException, IllegalArgumentException {

		Peticion peticion = this.repoPeticion.findById(peticionId).get();

		String idMascota = peticion.getMascotaId();

		String idUser = peticion.getUsuarioId();

		if (!servicioMascota.isDisponible(idMascota))
			throw new IllegalArgumentException("La mascota con id " + idMascota + " no está disponible para adopción/acogida.");

		Tutela tutelaObject = new Tutela(servicioUsuario.getUsuario(idUser), servicioMascota.getMascota(idMascota),
				peticion.isTutela() ? TipoTutela.ADOPCION : TipoTutela.ACOGIDA);

		Tutela tutela = this.repositorio.save(tutelaObject);

		servicioUsuario.anadirTutela(idUser, tutela);

		servicioMascota.anadirTutela(idMascota, tutela);
		
		servicioMascota.cancelarPeticion(peticion);

		servicioUsuario.cancelarPeticion(peticion);

		this.repoPeticion.delete(peticion);

		return tutela;
	}

	@PreAuthorize("@auth.isRefugioAuthorizedByTutelaId(#idTutela)")
	public Tutela getTutela(String idTutela) throws RepositoryException, EntityNotFoundException {

		if (idTutela == null || idTutela.isBlank())
			throw new IllegalArgumentException(INVALID_ID_MESSAGE);

		Optional<Tutela> result = this.repositorio.findById(idTutela);

		if (!result.isPresent())
			throw new EntityNotFoundException("La tutela con id " + idTutela + " no existe.");

		return result.get();
	}

	@PreAuthorize("@auth.isRefugioAuthorizedByTutelaId(#idTutela)")
	public boolean finalizarTutela(String idTutela) throws RepositoryException, EntityNotFoundException {

		if (idTutela == null || idTutela.isBlank())
			throw new IllegalArgumentException(INVALID_ID_MESSAGE);

		Tutela tutela = this.getTutela(idTutela);

		if (tutela.getFechaFin() != null)
			throw new IllegalArgumentException("Esta tutela ya está finalizada.");

		tutela.setFechaFin(LocalDate.now());

		servicioMascota.finalizarTutela(tutela.getMascota().getId());

		this.repositorio.save(tutela);

		return true;
	}

	public void deleteTutelaByMascotaId(String idMascota) throws RepositoryException, EntityNotFoundException {

		if (idMascota == null || idMascota.isBlank())
			throw new IllegalArgumentException(INVALID_ID_MESSAGE);

		this.repositorio.findByMascotaId(idMascota).stream().forEach(tutela -> this.repositorio.delete(tutela));
	}

	public Peticion registrarPeticion(Peticion peticion) throws RepositoryException, EntityNotFoundException {

		if (!this.servicioMascota.isDisponible(peticion.getMascotaId()))
			throw new IllegalArgumentException("La mascota no está disponible.");

		if (!servicioMascota.isPeticionDisponible(peticion))
			throw new IllegalArgumentException("Ya has realizado una petición para esta mascota.");

		Peticion peticionEntity = this.repoPeticion.save(peticion);

		servicioUsuario.addPeticion(peticion.getUsuarioId(), peticion);

		servicioMascota.addPeticion(peticion);

		return peticionEntity;
	}

	public Peticion findPeticion(String idPeticion) throws EntityNotFoundException {
		if (idPeticion == null || idPeticion.isBlank())
			throw new IllegalArgumentException(INVALID_ID_MESSAGE);

		Optional<Peticion> result = this.repoPeticion.findById(idPeticion);

		if (!result.isPresent())
			throw new EntityNotFoundException("La entidad con id " + idPeticion + " no ha sido encontrada.");

		return result.get();
	}

	@PreAuthorize("@auth.isAuthorizedToCancelByPeticionId(#peticionId)")
	public void cancelarPeticion(String peticionId) throws EntityNotFoundException, RepositoryException {

		Peticion peticion = this.findPeticion(peticionId);

		if (!servicioMascota.isDisponible(peticion.getMascotaId()))
			throw new IllegalArgumentException("La mascota ya ha sido adoptada/acogida.");

		servicioMascota.cancelarPeticion(peticion);

		servicioUsuario.cancelarPeticion(peticion);

		this.repoPeticion.delete(peticion);

	}

}
