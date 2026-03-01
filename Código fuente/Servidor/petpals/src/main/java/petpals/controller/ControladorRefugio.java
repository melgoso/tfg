package petpals.controller;

import java.io.IOException;
import java.net.URI;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.ModelAttribute;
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
import petpals.modelo.Refugio;
import petpals.modelo.DTO.LoginDTO;
import petpals.modelo.DTO.mascota.MascotaDTO;
import petpals.modelo.DTO.mascota.MascotaMapper;
import petpals.modelo.DTO.peticion.PeticionDTO;
import petpals.modelo.DTO.peticion.PeticionMapper;
import petpals.modelo.DTO.refugio.RefugioDTO;
import petpals.modelo.DTO.refugio.RefugioExtendedDTO;
import petpals.modelo.DTO.refugio.RefugioMapper;
import petpals.modelo.DTO.refugio.RefugioSignUpDTO;
import petpals.modelo.DTO.tutela.TutelaDTO;
import petpals.modelo.DTO.tutela.TutelaMapper;
import petpals.service.refugio.ServicioRefugio;

@RestController
@RequestMapping("/petpals/refugio")
public class ControladorRefugio {

	@Autowired
	private ServicioRefugio servicio;
	@Autowired
	private RefugioMapper mapper;
	@Autowired
	private MascotaMapper mapperMascota;
	@Autowired
	private PeticionMapper mapperPeticion;
	@Autowired
	private TutelaMapper mapperTutela;

	@PostMapping(value = "/signup", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
	public ResponseEntity<RefugioDTO> registrar(@Valid @ModelAttribute RefugioSignUpDTO refugioDTO,
			@RequestPart(value = "fotoPerfilUser", required = false) MultipartFile fotoPerfil)
			throws IllegalArgumentException, RepositoryException, EntityNotFoundException, IllegalStateException, IOException {

		Refugio refugio = servicio.createRefugio(mapper.signUpDTOtoEntity(refugioDTO), fotoPerfil);

		URI location = ServletUriComponentsBuilder.fromCurrentRequest().path("refugio/{id}")
				.buildAndExpand(refugio.getId()).toUri();

		return ResponseEntity.created(location).body(mapper.toDto(refugio));
	}

	@PostMapping("/login")
	public ResponseEntity<Object> login(@Valid @RequestBody LoginDTO login)
			throws RepositoryException, EntityNotFoundException {

		String token = servicio.login(login.getEmail(), login.getContrasena());

		Map<String, String> map = new HashMap<>();

		map.put("Token", token);

		return ResponseEntity.ok(map);
	}

	@PutMapping
	public ResponseEntity<String> update(@Valid @RequestBody RefugioDTO refugio)
			throws IllegalArgumentException, RepositoryException, EntityNotFoundException {

		servicio.actualizar(mapper.toEntity(refugio));

		return ResponseEntity.ok("Refugio actualizado con éxito.");
	}

	@GetMapping("/{idRefugio}")
	public ResponseEntity<RefugioDTO> getRefugio(@PathVariable String idRefugio)
			throws RepositoryException, EntityNotFoundException {

		return ResponseEntity.ok(mapper.toDto(servicio.getRefugio(idRefugio)));
	}

	@GetMapping("/extended/{idRefugio}")
	public ResponseEntity<RefugioExtendedDTO> getRefugioExtended(@PathVariable String idRefugio)
			throws RepositoryException, EntityNotFoundException {

		RefugioExtendedDTO refugioExtended = mapper.toExtendedDto(servicio.getRefugio(idRefugio));

		return ResponseEntity.ok(refugioExtended);
	}

	@GetMapping("/{idRefugio}/mascotas")
	public ResponseEntity<List<MascotaDTO>> getMascotas(@PathVariable String idRefugio)
			throws RepositoryException, EntityNotFoundException {

		List<MascotaDTO> mascotas = servicio.getMascotas(idRefugio).stream().map(m -> mapperMascota.toDto(m))
				.collect(Collectors.toList());

		return ResponseEntity.ok(mascotas);
	}

	@GetMapping("/{idRefugio}/peticiones")
	public ResponseEntity<List<PeticionDTO>> getPeticiones(@PathVariable String idRefugio)
			throws RepositoryException, EntityNotFoundException {

		List<PeticionDTO> peticiones = servicio.getPeticiones(idRefugio).stream().map(m -> mapperPeticion.toDto(m))
				.collect(Collectors.toList());

		return ResponseEntity.ok(peticiones);
	}

	@GetMapping("/{idRefugio}/tutelas")
	public ResponseEntity<List<TutelaDTO>> getTutelas(@PathVariable String idRefugio)
			throws RepositoryException, EntityNotFoundException {

		List<TutelaDTO> tutelas = servicio.getTutelas(idRefugio).stream().map(m -> mapperTutela.toDto(m))
				.collect(Collectors.toList());

		return ResponseEntity.ok(tutelas);
	}

	@GetMapping
	public ResponseEntity<List<RefugioDTO>> findAll() {

		List<RefugioDTO> refugios = servicio.findAllRefugios().stream().map(r -> mapper.toDto(r))
				.collect(Collectors.toList());

		return refugios.isEmpty() ? ResponseEntity.noContent().build() : ResponseEntity.ok(refugios);
	}

}
