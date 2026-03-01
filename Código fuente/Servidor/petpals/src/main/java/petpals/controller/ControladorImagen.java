package petpals.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.core.io.Resource;
import org.springframework.core.io.ResourceLoader;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;

@RestController
@RequestMapping("/petpals/imagen")
public class ControladorImagen {

	@Autowired
	private ResourceLoader resourceLoader;

	@GetMapping("mascota/{imagen:.+}")
	public ResponseEntity<byte[]> obtenerImagenMascota(@PathVariable String imagen) throws IOException {
		Resource resource = resourceLoader.getResource("classpath:pet-img/" + imagen);
		Path path = Paths.get(resource.getURI());
		byte[] imagenBytes = Files.readAllBytes(path);

		return ResponseEntity.ok().contentType(MediaType.IMAGE_JPEG).body(imagenBytes);
	}

	@GetMapping("user/{imagen}")
	public ResponseEntity<byte[]> obtenerImagenUsuario(@PathVariable String imagen) throws IOException {
		Resource resource = resourceLoader.getResource("classpath:user-img/" + imagen);
		Path path = Paths.get(resource.getURI());
		byte[] imagenBytes = Files.readAllBytes(path);

		return ResponseEntity.ok().contentType(MediaType.IMAGE_JPEG).body(imagenBytes);
	}
}
