package petpals.modelo.DTO.usuario;

import java.util.List;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;
import petpals.modelo.DTO.mascota.MascotaDTO;
import petpals.modelo.DTO.peticion.PeticionDTO;
import petpals.modelo.DTO.tutela.TutelaDTO;

public class UsuarioExtendedDTO {

	private String id;
	
	@NotEmpty(message = "El nombre del usuario no debe estar vacío.")
	@Size(min = 3, max = 20, message = "El nombre del usuario debe tener al menos 3 caracteres y máximo 20.")
	private String nombre;
	
	@NotEmpty(message = "Los apellidos del usuario no debe estar vacíos.")
	@Size(min = 3, max = 30, message = "Los apellidos del usuario deben tener al menos 3 caracteres y máximo 30.")
	private String apellidos;
	
	@NotNull(message = "La edad del usuario no debe estar vacía.")
	@Min(value = 18, message = "La edad del usuario debe ser como mínimo de 18 años.")
	@Max(value = 100, message = "La edad del usuario debe ser como máximo de 100 años.")
	private int edad;
	
	@NotEmpty(message = "La ubicación del usuario no debe estar vacía.")
	@Pattern(regexp = "^[A-Za-záéíóúüÁÉÍÓÚÜñÑ]+ \\(\\d{5}\\), [A-Za-záéíóúüÁÉÍÓÚÜñÑ]+, [A-Za-záéíóúüÁÉÍÓÚÜñÑ]+$", message = "El formato de la ubicación es inválido.")
	private String ubicacion;
	
	@NotNull(message = "La lista de tutelas del usuario no debe ser nula.")
	private List<TutelaDTO> tutelas;
	
	@NotNull(message = "La lista de mascotas favoritas del usuario no debe ser nula.")
	private List<MascotaDTO> mascotasFavoritas;
	
	@NotNull(message = "La lista de peticiones del usuario no debe ser nula.")
	private List<PeticionDTO> peticiones;
	
	private String fotoPerfil;

	public UsuarioExtendedDTO() {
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

	public List<TutelaDTO> getTutelas() {
		return tutelas;
	}

	public void setTutelas(List<TutelaDTO> tutelas) {
		this.tutelas = tutelas;
	}

	public List<MascotaDTO> getMascotasFavoritas() {
		return mascotasFavoritas;
	}

	public void setMascotasFavoritas(List<MascotaDTO> mascotasFavoritas) {
		this.mascotasFavoritas = mascotasFavoritas;
	}

	public List<PeticionDTO> getPeticiones() {
		return peticiones;
	}

	public void setPeticiones(List<PeticionDTO> peticiones) {
		this.peticiones = peticiones;
	}

	public String getFotoPerfil() {
		return fotoPerfil;
	}

	public void setFotoPerfil(String fotoPerfil) {
		this.fotoPerfil = fotoPerfil;
	}

}
