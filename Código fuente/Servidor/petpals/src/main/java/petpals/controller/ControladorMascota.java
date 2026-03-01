package petpals.controller;

import java.io.IOException;
import java.net.URI;
import java.util.List;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RequestPart;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.servlet.support.ServletUriComponentsBuilder;

import jakarta.validation.Valid;
import petpals.exceptions.EntityNotFoundException;
import petpals.exceptions.RepositoryException;
import petpals.modelo.Estado;
import petpals.modelo.Mascota;
import petpals.modelo.Sexo;
import petpals.modelo.Tamaño;
import petpals.modelo.DTO.mascota.MascotaDTO;
import petpals.modelo.DTO.mascota.MascotaMapper;
import petpals.service.mascota.ServicioMascota;

@RestController
@RequestMapping("/petpals/mascota")
public class ControladorMascota {

	@Autowired
	private ServicioMascota servicio;
	@Autowired
	private MascotaMapper mapper;

	@RequestMapping(method = RequestMethod.POST, consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
	@PostMapping
	public ResponseEntity<MascotaDTO> registrar(@Valid @ModelAttribute MascotaDTO mascotaDTO,
			@RequestPart(value = "fotosMascota", required = false) List<MultipartFile> fotosMascota)
			throws RepositoryException, EntityNotFoundException, IllegalStateException, IOException {

		Mascota mascota = servicio.registrarMascota(mapper.toEntity(mascotaDTO), fotosMascota);

		URI location = ServletUriComponentsBuilder.fromCurrentRequest().path("mascota/{id}")
				.buildAndExpand(mascota.getId()).toUri();

		return ResponseEntity.created(location).body(mapper.toDto(mascota));
	}

	@GetMapping("/{id}")
	public ResponseEntity<MascotaDTO> getMascota(@PathVariable String id)
			throws RepositoryException, EntityNotFoundException {

		return ResponseEntity.ok(mapper.toDto(servicio.getMascota(id)));
	}

	@PutMapping
	public ResponseEntity<String> update(@Valid @RequestBody MascotaDTO mascota)
			throws IllegalArgumentException, RepositoryException, EntityNotFoundException {

		servicio.updateMascota(mapper.toEntity(mascota));

		return ResponseEntity.ok("Mascota actualizada con éxito.");
	}

	@PutMapping("/estado/{id}")
	public ResponseEntity<String> setEstado(@PathVariable String id, @RequestParam(required = true) Estado estado)
			throws RepositoryException, EntityNotFoundException {

		return servicio.setEstado(id, estado) ? ResponseEntity.ok("Mascota actualizada con éxito.")
				: ResponseEntity.status(HttpStatus.UNPROCESSABLE_ENTITY).body(
						"El estado de la mascota no ha podido ser actualizado ya que la mascota ya está en tutela.");
	}

	@DeleteMapping("/{id}")
	public ResponseEntity<String> remove(@PathVariable String id) throws RepositoryException, EntityNotFoundException {

		servicio.removeMascota(id);

		return ResponseEntity.ok("Mascota eliminada con éxito.");
	}

	@GetMapping
	public ResponseEntity<List<MascotaDTO>> buscarMascotas(@RequestParam(required = false) String especie,
			@RequestParam(required = false) Tamaño tamaño, @RequestParam(required = false) Sexo sexo,
			@RequestParam(required = false) Estado estado, @RequestParam(required = false) String nombreRefugio,
			@RequestParam(required = false) String pais) throws RepositoryException {

		List<MascotaDTO> mascotas = servicio.findMascotasByFiltros(especie, tamaño, sexo, estado, nombreRefugio, pais)
				.stream().map(m -> mapper.toDto(m)).collect(Collectors.toList());

		return mascotas.isEmpty() ? ResponseEntity.noContent().build() : ResponseEntity.ok(mascotas);
	}

}
