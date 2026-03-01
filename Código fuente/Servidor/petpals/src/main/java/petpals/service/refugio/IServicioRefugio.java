package petpals.service.refugio;

import java.io.IOException;
import java.util.List;

import org.springframework.web.multipart.MultipartFile;

import petpals.exceptions.EntityNotFoundException;
import petpals.exceptions.RepositoryException;
import petpals.modelo.Mascota;
import petpals.modelo.Peticion;
import petpals.modelo.Refugio;
import petpals.modelo.Tutela;

public interface IServicioRefugio {

	Refugio createRefugio(Refugio refugio, MultipartFile fotoPerfil) throws RepositoryException, EntityNotFoundException, IllegalStateException, IOException;

	Refugio getRefugio(String idRefugio) throws RepositoryException, EntityNotFoundException;
	
	String login(String email, String contrasena) throws RepositoryException, EntityNotFoundException;
	
	void actualizar(Refugio refugio) throws RepositoryException, EntityNotFoundException;

	void anadirTutela(String idRefugio, Tutela tutela) throws RepositoryException, EntityNotFoundException;

	void anadirMascota(Mascota mascota, String idRefugio) throws RepositoryException, EntityNotFoundException;
	
	List<Mascota> getMascotas(String idRefugio) throws RepositoryException, EntityNotFoundException;
	
	List<Peticion> getPeticiones(String idRefugio) throws RepositoryException, EntityNotFoundException;
	
	List<Tutela> getTutelas(String idRefugio) throws RepositoryException, EntityNotFoundException;
	
	List<Refugio> findAllRefugios();
}
