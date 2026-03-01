package petpals.controller;

import java.net.URI;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.servlet.support.ServletUriComponentsBuilder;

import jakarta.validation.Valid;
import petpals.exceptions.EntityNotFoundException;
import petpals.exceptions.RepositoryException;
import petpals.modelo.Peticion;
import petpals.modelo.Tutela;
import petpals.modelo.DTO.peticion.PeticionDTO;
import petpals.modelo.DTO.peticion.PeticionMapper;
import petpals.modelo.DTO.tutela.TutelaDTO;
import petpals.modelo.DTO.tutela.TutelaMapper;
import petpals.service.tutela.ServicioTutela;

@RestController
@RequestMapping("/petpals/tutela")
@CrossOrigin(origins = "http://localhost:3000")
public class ControladorTutela {

	@Autowired
	private ServicioTutela servicio;
	@Autowired
	private TutelaMapper mapper;
	@Autowired
	private PeticionMapper mapperPeticion;

	// para aceptar la peticion
	@PostMapping("/{peticionId}")
	public ResponseEntity<TutelaDTO> aceptarPeticion(@PathVariable String peticionId)
			throws RepositoryException, IllegalArgumentException, EntityNotFoundException {
			
		Tutela tutela = servicio.aceptarPeticion(peticionId);

		URI location = ServletUriComponentsBuilder.fromCurrentRequest().path("tutela/{id}")
				.buildAndExpand(tutela.getId()).toUri();
		return ResponseEntity.created(location).body(mapper.toDto(tutela));

	}
	
	//para realizar las peticiones
	@PostMapping("/peticion")
	public ResponseEntity<Peticion> registrarPeticion(@Valid @RequestBody PeticionDTO peticionDTO)
			throws RepositoryException, IllegalArgumentException, EntityNotFoundException {
		
		Peticion pet = servicio.registrarPeticion(mapperPeticion.toEntity(peticionDTO));

		return ResponseEntity.ok(pet);
	}

	@GetMapping("/{idTutela}")
	public ResponseEntity<TutelaDTO> getTutela(@PathVariable String idTutela)
			throws RepositoryException, EntityNotFoundException {
		return ResponseEntity.ok(mapper.toDto(servicio.getTutela(idTutela)));
	}

	@PutMapping("/{idTutela}")
	public ResponseEntity<String> finalizarTutela(@PathVariable String idTutela)
			throws IllegalArgumentException, RepositoryException, EntityNotFoundException {
		servicio.finalizarTutela(idTutela);
		return ResponseEntity.ok("Tutela finalizada.");
	}
	
	@DeleteMapping("/{peticionId}")
	public ResponseEntity<String> cancelarPeticion(@PathVariable String peticionId)
			throws IllegalArgumentException, RepositoryException, EntityNotFoundException {
		servicio.cancelarPeticion(peticionId);
		return ResponseEntity.ok("Peticion cancelada.");
	}
}
