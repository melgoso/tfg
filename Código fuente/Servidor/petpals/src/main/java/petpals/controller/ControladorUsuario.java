package petpals.controller;

import java.io.IOException;
import java.net.URI;
import java.util.HashMap;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestPart;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.servlet.support.ServletUriComponentsBuilder;

import jakarta.validation.Valid;
import petpals.exceptions.EntityNotFoundException;
import petpals.exceptions.RepositoryException;
import petpals.modelo.Usuario;
import petpals.modelo.DTO.LoginDTO;
import petpals.modelo.DTO.usuario.UsuarioDTO;
import petpals.modelo.DTO.usuario.UsuarioExtendedDTO;
import petpals.modelo.DTO.usuario.UsuarioMapper;
import petpals.modelo.DTO.usuario.UsuarioSignUpDTO;
import petpals.service.usuario.ServicioUsuario;

@RestController
@RequestMapping("/petpals/usuario")
public class ControladorUsuario {

	@Autowired
	private ServicioUsuario servicio;
	@Autowired
	private UsuarioMapper mapper;

	@PostMapping(value = "/signup", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
	public ResponseEntity<UsuarioDTO> registrar(@Valid @ModelAttribute UsuarioSignUpDTO usuario,
			@RequestPart(value = "fotoPerfilUser", required = false) MultipartFile fotoPerfil)
			throws IllegalArgumentException, RepositoryException, EntityNotFoundException,
			IllegalStateException, IOException {

		Usuario user = servicio.registrar(mapper.signUpToEntity(usuario), fotoPerfil);

		URI location = ServletUriComponentsBuilder.fromCurrentRequest().path("usuario/{id}")
				.buildAndExpand(user.getId()).toUri();

		return ResponseEntity.created(location).body(mapper.toDto(user));
	}

	@PostMapping("/login")
	public ResponseEntity<Object> login(@Valid @RequestBody LoginDTO login)
			throws RepositoryException, EntityNotFoundException {

		String token = servicio.login(login.getEmail(), login.getContrasena());

		Map<String, String> map = new HashMap<>();

		map.put("Token", token);

		return ResponseEntity.ok(map);
	}

	@GetMapping("/{idUsuario}")
	public ResponseEntity<UsuarioDTO> getUsuario(@PathVariable String idUsuario)
			throws RepositoryException, EntityNotFoundException {

		Usuario user = servicio.getUsuario(idUsuario);

		return ResponseEntity.ok(mapper.toDto(user));
	}

	@GetMapping("/extended/{idUsuario}")
	public ResponseEntity<UsuarioExtendedDTO> getUsuarioExtended(@PathVariable String idUsuario)
			throws RepositoryException, EntityNotFoundException {

		Usuario user = servicio.getUsuario(idUsuario);

		return ResponseEntity.ok(mapper.toExtendedDto(user));
	}

	@PutMapping
	public ResponseEntity<String> update(@Valid @RequestBody UsuarioDTO user)
			throws IllegalArgumentException, RepositoryException, EntityNotFoundException {

		servicio.actualizar(mapper.toEntity(user));

		return ResponseEntity.ok("Usuario actualizado con éxito.");
	}

	@PatchMapping("/{idUser}/like/{idMascota}")
	public ResponseEntity<String> addFavorita(@PathVariable String idUser, @PathVariable String idMascota)
			throws RepositoryException, EntityNotFoundException {

		return servicio.addFav(idUser, idMascota) ? ResponseEntity.ok().body("Mascota añadida a favoritos.")
				: ResponseEntity.badRequest().body("La mascota no está disponible.");

	}

	@PatchMapping("/{idUser}/dislike/{idMascota}")
	public ResponseEntity<String> removeFavorita(@PathVariable String idUser, @PathVariable String idMascota)
			throws RepositoryException, EntityNotFoundException {

		return servicio.removeFav(idUser, idMascota) ? ResponseEntity.ok().body("Mascota eliminada de favoritos.")
				: ResponseEntity.notFound().build();
	}

	@GetMapping("/favorita/{idUser}/{idMascota}")
	public ResponseEntity<Boolean> isMascotaFavorita(@PathVariable String idUser, @PathVariable String idMascota)
			throws RepositoryException, EntityNotFoundException {

		return ResponseEntity.ok(this.servicio.isMascotaFavorita(idUser, idMascota));
	}

	@DeleteMapping("/{id}")
	public ResponseEntity<String> remove(@PathVariable String id) throws RepositoryException, EntityNotFoundException {

		servicio.removeUser(id);

		return ResponseEntity.ok("Usuario eliminado con éxito.");
	}

}
