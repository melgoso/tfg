package petpals.service.refugio;

import java.io.File;
import java.util.List;
import java.util.Optional;
import java.util.UUID;
import java.util.stream.Collectors;
import java.util.stream.Stream;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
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
import petpals.modelo.Refugio;
import petpals.modelo.TipoTutela;
import petpals.modelo.Tutela;
import petpals.repository.RepositorioRefugio;
import petpals.security.jwt.JwtUtils;

@Service
public class ServicioRefugio implements IServicioRefugio {

	@Autowired
	private RepositorioRefugio repo;
	@Autowired
	private JwtUtils jwtUtils;
	@Autowired
	private PasswordEncoder passwordEncoder;
	@Autowired
	private AuthenticationManager authenticationManager;
	private final static String INVALID_ID_MESSAGE = "el id proporcionado no es válido, no debe ser nulo o estar en blanco.";
	@Value("${upload.path.user}")
	private String upload_path;
	
	public Refugio createRefugio(Refugio refugio, MultipartFile fotoPerfil)
			throws RepositoryException, EntityNotFoundException, IllegalStateException, java.io.IOException {

		if (this.repo.existsByEmail(refugio.getEmail()))
			throw new EmailAlreadyExistsException(
					"Ya existe una cuenta de PetPals asociada a ese correo electrónico, por favor, utiliza otro.");

		if (fotoPerfil != null)
			try {
				String fotoFileName = UUID.randomUUID().toString() + "_" + fotoPerfil.getOriginalFilename();
				String filePath = upload_path + fotoFileName;
				File fotoFile = new File(filePath);
				fotoPerfil.transferTo(fotoFile);
				refugio.setFotoPerfil(fotoFileName);
			} catch (IllegalStateException | java.io.IOException e) {
				throw e;
			}

		else
			refugio.setFotoPerfil("default.jpg");

		refugio.setContrasena(passwordEncoder.encode(refugio.getContrasena()));

		return this.repo.save(refugio);
	}

	public String login(String email, String contrasena) throws EntityNotFoundException, RepositoryException {

		if (email == null || email.isBlank() || contrasena == null || contrasena.isBlank())
			throw new IllegalArgumentException("Parámetros incorrectos o no presentes.");

		Refugio refugio = this.repo.findByEmail(email);

		if (refugio == null)
			throw new EntityNotFoundException("No existe ningún refugio asociado a ese email, prueba con otro.");

		authenticationManager.authenticate(new UsernamePasswordAuthenticationToken(email, contrasena));

		var jwt = jwtUtils.generateToken(refugio.getId(), email, refugio.getNombre(), Refugio.class.getSimpleName(),
				refugio.getFotoPerfil());

		return jwt;
	}

	public Refugio getRefugio(String idRefugio) throws RepositoryException, EntityNotFoundException {

		if (idRefugio == null || idRefugio.isBlank())
			throw new IllegalArgumentException(INVALID_ID_MESSAGE);

		Optional<Refugio> result = this.repo.findById(idRefugio);

		if (!result.isPresent())
			throw new EntityNotFoundException("El refugio con id " + idRefugio + " no existe.");

		return result.get();
	}

	public List<Refugio> findAllRefugios() {

		return repo.findAll();
	}

	// no estan en el controlador
	@PreAuthorize("@auth.isRefugioAuthorizedById(#idRefugio)")
	public void anadirTutela(String idRefugio, Tutela tutela) throws RepositoryException, EntityNotFoundException {

		if (idRefugio == null || idRefugio.isBlank())
			throw new IllegalArgumentException(INVALID_ID_MESSAGE);

		if (tutela == null)
			throw new IllegalArgumentException("la tutela proporcionada es inválida.");

		Refugio refugio = this.getRefugio(idRefugio);

		if (tutela.getTipoCustodia().equals(TipoTutela.ACOGIDA))
			refugio.addAcogida(tutela);
		else
			refugio.addAdopcion(tutela);

		this.repo.save(refugio);
	}

	@PreAuthorize("@auth.isRefugioAuthorizedById(#idRefugio)")
	public void anadirMascota(Mascota mascota, String idRefugio) throws RepositoryException, EntityNotFoundException {

		if (idRefugio == null || idRefugio.isBlank())
			throw new IllegalArgumentException(INVALID_ID_MESSAGE);

		if (mascota == null)
			throw new IllegalArgumentException("la mascota proporcionada es inválida.");

		Refugio refugio = this.getRefugio(idRefugio);

		refugio.addMascota(mascota);

		this.repo.save(refugio);
	}

	public List<Mascota> getMascotas(String idRefugio) throws RepositoryException, EntityNotFoundException {

		Refugio refugio = this.getRefugio(idRefugio);

		return refugio.getMascotas();
	}

	@Override
	public List<Peticion> getPeticiones(String idRefugio) throws RepositoryException, EntityNotFoundException {

		Refugio refugio = this.getRefugio(idRefugio);

		return refugio.getMascotas().stream().flatMap(m -> m.getPeticiones().stream()).collect(Collectors.toList());
	}

	@Override
	public List<Tutela> getTutelas(String idRefugio) throws RepositoryException, EntityNotFoundException {

		Refugio refugio = this.getRefugio(idRefugio);

		return Stream.concat(refugio.getAcogidas().stream(), refugio.getAdopciones().stream())
				.collect(Collectors.toList());
	}

	@PreAuthorize("@auth.isRefugioAuthorizedById(#refugio.id)")
	public void actualizar(@P("refugio") Refugio refugio) throws RepositoryException, EntityNotFoundException {

		if (refugio.getId() == null || refugio.getId().isBlank())
			throw new IllegalArgumentException(INVALID_ID_MESSAGE);

		Refugio refugioEntity = this.getRefugio(refugio.getId());

		refugioEntity.setNombre(refugio.getNombre());

		refugioEntity.setDescripcion(refugio.getDescripcion());

		refugioEntity.setUbicacion(refugio.getUbicacion());

		refugioEntity.setNombreResponsable(refugio.getNombreResponsable());

		refugioEntity.setDniResponsable(refugio.getDniResponsable());
		
		refugioEntity.setContacto(refugio.getContacto());
		
		repo.save(refugioEntity);
	}

}
