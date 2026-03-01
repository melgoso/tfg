package petpals.modelo.DTO.refugio;

import java.time.LocalDate;
import java.util.Map;

import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;
import petpals.modelo.Redes;

public class RefugioDTO {

	private String id;
	@NotEmpty(message = "El nombre del refugio no debe estar vacío.")
	@Size(min = 5, max = 20, message = "El nombre del refugio debe tener al menos 5 caracteres y máximo 20.")
	private String nombre;
	@NotEmpty(message = "La descripción del refugio no debe estar vacía.")
	@Size(min = 30, message = "Se debe proporcionar una descripción del refugio de al menos 30 caracteres.")
	private String descripcion;
	@NotNull
	private LocalDate fechaAlta;
	@NotEmpty(message = "El nombre del responsable del refugio no debe estar vacío.")
	@Size(min = 5, message = "El nombre del responsable del refugio debe tener al menos 3 caracteres.")
	private String nombreResponsable;
	@NotEmpty(message = "El DNI del responsable del refugio no debe estar vacío.")
	@Pattern(regexp = "(\\d{8})([A-Z]{1})", message = "El dni del responsable debe tener 8 dígitos seguidos de una letra.")
	private String dniResponsable;
	@NotEmpty(message = "La ubicación del refugio no debe estar vacía.")
	@Pattern(regexp = "^\\s*[^,]+\\s*,\\s*\\d+\\s*,\\s*[^,]+\\s*,\\s*[A-Za-záéíóúüÁÉÍÓÚÜñÑ]+\\s*$", message = "El formato de la ubicación es inválido.")
	private String ubicacion;
	
	private Map<Redes, String> contacto;
	
	private String fotoPerfil;

	public RefugioDTO() {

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

	public String getUbicacion() {
		return ubicacion;
	}

	public void setUbicacion(String ubicacion) {
		this.ubicacion = ubicacion;
	}

	public String getFotoPerfil() {
		return fotoPerfil;
	}

	public void setFotoPerfil(String fotoPerfil) {
		this.fotoPerfil = fotoPerfil;
	}

	public Map<Redes, String> getContacto() {
		return contacto;
	}

	public void setContacto(Map<Redes, String> contacto) {
		this.contacto = contacto;
	}

}
