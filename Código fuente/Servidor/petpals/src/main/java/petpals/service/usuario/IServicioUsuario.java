package petpals.service.usuario;

import org.springframework.web.multipart.MultipartFile;

import petpals.exceptions.EntityNotFoundException;
import petpals.exceptions.RepositoryException;
import petpals.modelo.Peticion;
import petpals.modelo.Tutela;
import petpals.modelo.Usuario;

public interface IServicioUsuario {

	Usuario registrar(Usuario user, MultipartFile fotoPerfil) throws RepositoryException, IllegalArgumentException, IllegalStateException, java.io.IOException;

	Usuario getUsuario(String id) throws RepositoryException, EntityNotFoundException;

	Usuario getUsuarioByEmail(String email) throws RepositoryException, EntityNotFoundException;

	void actualizar(Usuario user) throws RepositoryException, EntityNotFoundException, IllegalArgumentException;

	String login(String email, String contrasena) throws RepositoryException, EntityNotFoundException;

	boolean anadirTutela(String id, Tutela tutela) throws RepositoryException, EntityNotFoundException;

	boolean addFav(String id, String idMascota) throws RepositoryException, EntityNotFoundException;

	boolean removeFav(String id, String idMascota) throws RepositoryException, EntityNotFoundException;
	
	boolean isMascotaFavorita(String idUser, String idMascota) throws RepositoryException, EntityNotFoundException;

	boolean addPeticion(String id, Peticion peticion) throws RepositoryException, EntityNotFoundException;

	boolean removePeticion(String id, Peticion peticion) throws RepositoryException, EntityNotFoundException;

	void removeUser(String id) throws RepositoryException, EntityNotFoundException;

	void cancelarPeticion(Peticion peticion) throws RepositoryException, EntityNotFoundException;

}
