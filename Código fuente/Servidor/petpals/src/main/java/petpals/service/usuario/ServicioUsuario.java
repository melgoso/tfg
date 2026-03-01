package petpals.service.usuario;

import java.io.File;
import java.util.Optional;
import java.util.UUID;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.access.prepost.PostAuthorize;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.parameters.P;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import petpals.exceptions.EmailAlreadyExistsException;
import petpals.exceptions.EntityNotFoundException;
import petpals.exceptions.RepositoryException;
import petpals.modelo.Mascota;
import petpals.modelo.Peticion;
import petpals.modelo.Tutela;
import petpals.modelo.Usuario;
import petpals.repository.RepositorioUsuario;
import petpals.security.jwt.JwtUtils;
import petpals.service.mascota.ServicioMascota;

@Service
public class ServicioUsuario implements IServicioUsuario {

	@Autowired
	private RepositorioUsuario repositorio;
	@Autowired
	private ServicioMascota servicioMascota;
	@Autowired
	private JwtUtils jwtUtils;
	@Autowired
	private PasswordEncoder passwordEncoder;
	@Autowired
	private AuthenticationManager authenticationManager;
	private final static String INVALID_ID_MESSAGE = "el id proporcionado no es válido, no debe ser nulo o estar en blanco.";
	@Value("${upload.path.user}")
	private String upload_path;
	
	public Usuario registrar(Usuario user, MultipartFile fotoPerfil)
			throws RepositoryException, IllegalArgumentException, IllegalStateException, java.io.IOException {

		if (this.repositorio.existsByEmail(user.getEmail()))
			throw new EmailAlreadyExistsException(
					"Ya existe una cuenta de PetPals con ese correo electrónico, por favor, utiliza otro.");

		if (fotoPerfil != null) {
			String fotoFileName = UUID.randomUUID().toString() + "_" + fotoPerfil.getOriginalFilename();
			File fotoFile = new File(upload_path + fotoFileName);
			fotoPerfil.transferTo(fotoFile);
			user.setFotoPerfil(fotoFileName);
		} else
			user.setFotoPerfil("default.jpg");

		user.setContrasena(passwordEncoder.encode(user.getContrasena()));

		return repositorio.save(user);
	}

	public Usuario getUsuario(String id) throws RepositoryException, EntityNotFoundException {

		if (id == null || id.isBlank())
			throw new IllegalArgumentException(INVALID_ID_MESSAGE);

		Optional<Usuario> result = this.repositorio.findById(id);

		if (!result.isPresent())
			throw new EntityNotFoundException("el usuario con id " + id + " no existe.");

		return result.get();
	}

	@PostAuthorize("@auth.isUserAuthorized(returnObject.id)")
	public Usuario getUsuarioByEmail(String email) throws RepositoryException, EntityNotFoundException {

		if (email == null || email.isBlank())
			throw new IllegalArgumentException(INVALID_ID_MESSAGE);

		Usuario usuario = this.repositorio.findByEmail(email);

		if (usuario == null)
			throw new EntityNotFoundException("el usuario con email " + email + " no existe.");

		return usuario;
	}

	@PreAuthorize("@auth.isUserAuthorized(#userData.id)")
	public void actualizar(@P("userData") Usuario userData)
			throws RepositoryException, EntityNotFoundException, IllegalArgumentException {

		if (userData.getId() == null || userData.getId().isBlank())
			throw new IllegalArgumentException(INVALID_ID_MESSAGE);

		Usuario usuario = this.getUsuario(userData.getId());

		usuario.setNombre(userData.getNombre());

		usuario.setApellidos(userData.getApellidos());

		usuario.setEdad(userData.getEdad());

		usuario.setUbicacion(userData.getUbicacion());

		repositorio.save(usuario);
	}

	public String login(String email, String contrasena) throws RepositoryException, EntityNotFoundException {

		if (email == null || email.isBlank() || contrasena == null || contrasena.isBlank())
			throw new IllegalArgumentException("Parámetros incorrectos o no presentes.");

		Usuario usuario = this.repositorio.findByEmail(email);

		if (usuario == null)
			throw new EntityNotFoundException("No existe ningún usuario asociado a ese email, prueba con otro.");

		authenticationManager.authenticate(new UsernamePasswordAuthenticationToken(email, contrasena));

		var jwt = jwtUtils.generateToken(usuario.getId(), email, usuario.getNombre(), Usuario.class.getSimpleName(),
				usuario.getFotoPerfil());

		return jwt;
	}

	@PreAuthorize("@auth.isRefugioAuthorizedById(#tutela.mascota.refugio.id)")
	public boolean anadirTutela(String id, Tutela tutela) throws RepositoryException, EntityNotFoundException {

		if (id == null || id.isBlank())
			throw new IllegalArgumentException(INVALID_ID_MESSAGE);

		if (tutela == null)
			throw new IllegalArgumentException("la tutela proporcionada no es válida.");

		Usuario user = this.getUsuario(id);

		user.addTutela(tutela);

		this.repositorio.save(user);

		return true;
	}

	@PreAuthorize("@auth.isUserAuthorized(#id)")
	public boolean addFav(@P("id") String id, String idMascota) throws RepositoryException, EntityNotFoundException {

		if (id == null || id.isBlank())
			throw new IllegalArgumentException(INVALID_ID_MESSAGE);

		if (idMascota == null || idMascota.isBlank())
			throw new IllegalArgumentException(INVALID_ID_MESSAGE);

		Usuario user = this.getUsuario(id);

		Mascota mascota = servicioMascota.getMascota(idMascota);

		if (!servicioMascota.isDisponible(idMascota))
			return false;

		user.addFavorita(mascota);

		servicioMascota.addLike(idMascota);

		this.repositorio.save(user);

		return true;
	}

	@PreAuthorize("@auth.isUserAuthorized(#id)")
	public boolean removeFav(@P("id") String id, String idMascota) throws RepositoryException, EntityNotFoundException {

		if (id == null || id.isBlank())
			throw new IllegalArgumentException(INVALID_ID_MESSAGE);

		if (idMascota == null || idMascota.isBlank())
			throw new IllegalArgumentException(INVALID_ID_MESSAGE);

		Usuario user = this.getUsuario(id);

		if (!user.removeFavorita(idMascota))
			return false;

		servicioMascota.removeLike(idMascota);

		this.repositorio.save(user);

		return true;
	}

	public boolean addPeticion(String id, Peticion peticion) throws RepositoryException, EntityNotFoundException {

		if (id == null || id.isBlank())
			throw new IllegalArgumentException(INVALID_ID_MESSAGE);

		Usuario user = this.getUsuario(id);
		user.addPeticion(peticion);
		this.repositorio.save(user);
		return true;
	}

	public boolean removePeticion(String id, Peticion peticion) throws RepositoryException, EntityNotFoundException {

		if (id == null || id.isBlank())
			throw new IllegalArgumentException(INVALID_ID_MESSAGE);

		Usuario user = this.getUsuario(id);
		user.removePeticion(peticion);
		this.repositorio.save(user);
		return true;
	}

	public void removeUser(String id) throws RepositoryException, EntityNotFoundException {

		this.repositorio.deleteById(id);
	}

	@Override
	public void cancelarPeticion(Peticion peticion) throws RepositoryException, EntityNotFoundException {

		Usuario usuario = this.getUsuario(peticion.getUsuarioId());

		usuario.removePeticion(peticion);

		this.repositorio.save(usuario);
	}

	public boolean isMascotaFavorita(String idUser, String idMascota)
			throws RepositoryException, EntityNotFoundException {

		Usuario usuario = this.getUsuario(idUser);

		return usuario.getFavoritas().stream().anyMatch(m -> m.getId().equals(idMascota));
	}

}
