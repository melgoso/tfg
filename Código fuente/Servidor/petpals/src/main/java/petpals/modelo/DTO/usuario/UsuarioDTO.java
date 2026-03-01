package petpals.modelo.DTO.usuario;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

public class UsuarioDTO {

	private String id;
	@NotEmpty(message = "El nombre del usuario no debe estar vacío.")
	@Size(min = 3, max = 20, message = "El nombre del usuario debe tener al menos 3 caracteres y máximo 20.")
	private String nombre;
	@NotEmpty(message = "Los apellidos del usuario no debe estar vacíos.")
	@Size(min = 3, max = 30, message = "Los apellidos del usuario deben tener al menos 3 caracteres y máximo 30.")
	private String apellidos;
	@NotNull(message = "La edad del usuario no debe estar vacía.")
	@Min(value = 18 , message = "La edad del usuario debe ser como mínimo de 18 años.")
	@Max(value = 100 , message = "La edad del usuario debe ser como máximo de 100 años.")
	private int edad;
	@NotEmpty(message = "La ubicación del usuario no debe estar vacía.")
	@Pattern(regexp = "^\\s*[^,]+\\s*,\\s*\\d+\\s*,\\s*[^,]+\\s*,\\s*[A-Za-záéíóúüÁÉÍÓÚÜñÑ]+\\s*$", message = "El formato de la ubicación es inválido.")
	private String ubicacion;
	
	private String fotoPerfil;
	
	public UsuarioDTO() {
	}

	public String getId() {
		return id;
	}

	public void setId(String id) {
		this.id = id;
	}

	public String getNombre() {
		return nombre;
	}

	public void setNombre(String nombre) {
		this.nombre = nombre;
	}

	public String getApellidos() {
		return apellidos;
	}

	public void setApellidos(String apellidos) {
		this.apellidos = apellidos;
	}

	public Integer getEdad() {
		return edad;
	}

	public void setEdad(Integer edad) {
		this.edad = edad;
	}

	public String getUbicacion() {
		return ubicacion;
	}

	public void setUbicacion(String ubicacion) {
		this.ubicacion = ubicacion;
	}

	public void setEdad(int edad) {
		this.edad = edad;
	}

	public String getFotoPerfil() {
		return fotoPerfil;
	}

	public void setFotoPerfil(String fotoPerfil) {
		this.fotoPerfil = fotoPerfil;
	}

}
