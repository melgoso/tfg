package petpals.service.mascota;

import java.io.IOException;
import java.util.List;

import org.springframework.web.multipart.MultipartFile;

import petpals.exceptions.EntityNotFoundException;
import petpals.exceptions.RepositoryException;
import petpals.modelo.Estado;
import petpals.modelo.Mascota;
import petpals.modelo.Peticion;
import petpals.modelo.Sexo;
import petpals.modelo.Tamaño;
import petpals.modelo.Tutela;

public interface IServicioMascota {

	Mascota registrarMascota(Mascota mascota, List<MultipartFile> fotos) throws RepositoryException, EntityNotFoundException, IllegalStateException, IOException;

	Mascota getMascota(String idMascota) throws RepositoryException, EntityNotFoundException;

	void updateMascota(Mascota mascota) throws RepositoryException, EntityNotFoundException;

	boolean setEstado(String idMascota, Estado estado) throws RepositoryException, EntityNotFoundException;

	boolean anadirTutela(String idMascota, Tutela tutela) throws RepositoryException, EntityNotFoundException;

	boolean finalizarTutela(String idMascota) throws RepositoryException, EntityNotFoundException;

	void removeMascota(String idMascota) throws RepositoryException, EntityNotFoundException;

	boolean isDisponible(String idMascota) throws RepositoryException, EntityNotFoundException;

	void addLike(String idMascota) throws RepositoryException, EntityNotFoundException;

	void removeLike(String idMascota) throws RepositoryException, EntityNotFoundException;

	List<Mascota> findMascotasByFiltros(String especie, Tamaño tamaño, Sexo sexo, Estado estado, String nombreRefugio, String pais) throws RepositoryException;

	void addPeticion(Peticion peticion) throws RepositoryException, EntityNotFoundException;
	
	boolean isPeticionDisponible(Peticion peticion) throws RepositoryException, EntityNotFoundException;

	void cancelarPeticion(Peticion peticion) throws RepositoryException, EntityNotFoundException;
}
