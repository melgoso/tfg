package petpals.security;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Component;

import petpals.exceptions.EntityNotFoundException;
import petpals.exceptions.RepositoryException;
import petpals.repository.RepositorioMascota;
import petpals.repository.RepositorioPeticion;
import petpals.repository.RepositorioRefugio;
import petpals.repository.RepositorioTutela;
import petpals.repository.RepositorioUsuario;

@Component("auth")
public class AuthorizationLogic {

	@Autowired
	private RepositorioUsuario repoUsuario;
	@Autowired
	private RepositorioRefugio repoRefugio;
	@Autowired
	private RepositorioMascota repoMascota;
	@Autowired
	private RepositorioTutela repoTutela;
	@Autowired
	private RepositorioPeticion repoPeticion;
	private static final String NO_AUTH_MESSAGE = "No estás autorizado para consultar o modificar estos datos.";
	
	
	private boolean checkEmailMatchesCurrentUser(String... emails) {
		String currentUserEmail = SecurityContextHolder.getContext().getAuthentication().getName();
		    
		for (String email : emails) 
			if (currentUserEmail.equals(email)) 
				return true;
		throw new AccessDeniedException(NO_AUTH_MESSAGE);
	}

	
	public boolean isUserAuthorized(String id) throws RepositoryException, EntityNotFoundException {

		String email = this.repoUsuario.findById(id).orElseGet(null).getEmail();

		return checkEmailMatchesCurrentUser(email);
	}
	
	public boolean isRefugioAuthorizedById(String id) throws RepositoryException, EntityNotFoundException {

		String email = this.repoRefugio.findById(id).orElseGet(null).getEmail();

		return checkEmailMatchesCurrentUser(email);
	}
	
	
	public boolean isRefugioAuthorizedByMascotaId(String idMascota) throws RepositoryException, EntityNotFoundException {

		String email = this.repoMascota.findById(idMascota).orElseGet(null).getRefugio().getEmail();

		return checkEmailMatchesCurrentUser(email);
	}
	
	
	public boolean isRefugioAuthorizedByTutelaId(String idTutela) throws RepositoryException, EntityNotFoundException {

		String email = this.repoTutela.findById(idTutela).orElseGet(null).getMascota().getRefugio().getEmail();

		return checkEmailMatchesCurrentUser(email);
	}
	
	public boolean isRefugioAuthorizedByPeticionId(String idPeticion) throws RepositoryException, EntityNotFoundException {

		String email = this.repoMascota.findById(repoPeticion.findById(idPeticion).orElseGet(null).getMascotaId()).orElseGet(null).getRefugio().getEmail();

		return checkEmailMatchesCurrentUser(email);
	}
	
	/*Si usuario que realizo la peticion o refugio de la mascota esta autorizado para cancelarla*/
	public boolean isAuthorizedToCancelByPeticionId(String idPeticion) throws RepositoryException, EntityNotFoundException {

		String emailRefugio = this.repoMascota.findById(repoPeticion.findById(idPeticion).orElseGet(null).getMascotaId()).orElseGet(null).getRefugio().getEmail();
		String emailUsuario = this.repoUsuario.findById(this.repoPeticion.findById(idPeticion).orElseGet(null).getUsuarioId()).orElseGet(null).getEmail();

		return (checkEmailMatchesCurrentUser(emailRefugio, emailUsuario));
	}
}
