package petpals.modelo.DTO.refugio;

import java.time.LocalDate;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

public class RefugioSignUpDTO {

	private String id;
	@NotEmpty(message = "El nombre del refugio no debe estar vacío.")
	@Size(min = 5, max = 20, message = "El nombre del refugio debe tener al menos 5 caracteres y máximo 20.")
	private String nombre;
	@NotEmpty(message = "La descripción del refugio no debe estar vacía.")
	@Size(min = 30, max = 20, message = "Se debe proporcionar una descripción del refugio de al menos 30 caracteres.")
	private String descripcion;
	private LocalDate fechaAlta = LocalDate.now();
	@NotEmpty(message = "El nombre del responsable del refugio no debe estar vacío.")
	@Size(min = 3, message = "El nombre del responsable del refugio debe tener al menos 3 caracteres.")
	private String nombreResponsable;
	@NotEmpty(message = "El DNI del responsable del refugio no debe estar vacío.")
	@Pattern(regexp = "(\\d{8})([A-Z]{1})", message = "El dni del responsable debe tener 8 dígitos seguidos de una letra.")
	private String dniResponsable;
	@NotEmpty(message = "El email del responsable del refugio no debe estar vacío.")
	@Email
	private String email;
	@NotEmpty(message = "La ubicación del refugio no debe estar vacía.")
	@Pattern(regexp = "^\\s*[^,]+\\s*,\\s*\\d+\\s*,\\s*[^,]+\\s*,\\s*[A-Za-záéíóúüÁÉÍÓÚÜñÑ]+\\s*$", message = "El formato de la ubicación es inválido.")
	private String ubicacion;
	@NotEmpty(message = "La contraseña del refugio no debe estar vacía.")
	@Size(min = 5, message = "La contraseña debe tener al menos 5 caracteres.")
	private String contrasena;

	public RefugioSignUpDTO() {

	}

	public String getContrasena() {
		return contrasena;
	}

	public void setContrasena(String contrasena) {
		this.contrasena = contrasena;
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

	public String getDescripcion() {
		return descripcion;
	}

	public void setDescripcion(String descripcion) {
		this.descripcion = descripcion;
	}

	public LocalDate getFechaAlta() {
		return fechaAlta;
	}

	public void setFechaAlta(LocalDate fechaAlta) {
		this.fechaAlta = fechaAlta;
	}

	public String getNombreResponsable() {
		return nombreResponsable;
	}

	public void setNombreResponsable(String nombreResponsable) {
		this.nombreResponsable = nombreResponsable;
	}

	public String getDniResponsable() {
		return dniResponsable;
	}

	public void setDniResponsable(String dniResponsable) {
		this.dniResponsable = dniResponsable;
	}

	public String getEmail() {
		return email;
	}

	public void setEmail(String email) {
		this.email = email;
	}

	public String getUbicacion() {
		return ubicacion;
	}

	public void setUbicacion(String ubicacion) {
		this.ubicacion = ubicacion;
	}
}
