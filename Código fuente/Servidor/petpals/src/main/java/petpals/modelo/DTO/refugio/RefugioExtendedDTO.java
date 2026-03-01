package petpals.modelo.DTO.refugio;

import java.time.LocalDate;
import java.util.List;
import java.util.Map;

import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;
import petpals.modelo.Redes;
import petpals.modelo.DTO.mascota.MascotaDTO;

public class RefugioExtendedDTO {

	private String id;
	@NotEmpty(message = "El nombre del refugio no debe estar vacío.")
	@Size(min = 5, max = 20, message = "El nombre del refugio debe tener al menos 5 caracteres y máximo 20.")
	private String nombre;
	@NotEmpty(message = "La descripción del refugio no debe estar vacía.")
	@Size(min = 30, message = "Se debe proporcionar una descripción del refugio de al menos 30 caracteres.")
	private String descripcion;
	private LocalDate fechaAlta = LocalDate.now();
	@NotEmpty(message = "El nombre del responsable del refugio no debe estar vacío.")
	@Size(min = 5, message = "El nombre del responsable del refugio debe tener al menos 3 caracteres..")
	private String nombreResponsable;
	@NotEmpty(message = "El DNI del responsable del refugio no debe estar vacío.")
	@Pattern(regexp = "(\\d{8})([A-Z]{1})", message = "El dni del responsable debe tener 8 dígitos seguidos de una letra.")
	private String dniResponsable;
	@NotEmpty(message = "La ubicación del refugio no debe estar vacía.")
	@Pattern(regexp = "^[A-Za-záéíóúüÁÉÍÓÚÜñÑ]+ \\(\\d{5}\\), [A-Za-záéíóúüÁÉÍÓÚÜñÑ]+, [A-Za-záéíóúüÁÉÍÓÚÜñÑ]+$", message = "El formato de la ubicación es inválido.")
	private String ubicacion;
	@NotNull
	private int numAdopciones;
	@NotNull
	private int numAcogidas;
	@NotNull
	private List<MascotaDTO> mascotas;
	
	private Map<Redes, String> contacto;
	
	private String fotoPerfil;

	public RefugioExtendedDTO() {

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

	public int getNumAdopciones() {
		return numAdopciones;
	}

	public void setNumAdopciones(int numAdopciones) {
		this.numAdopciones = numAdopciones;
	}

	public int getNumAcogidas() {
		return numAcogidas;
	}

	public void setNumAcogidas(int numAcogidas) {
		this.numAcogidas = numAcogidas;
	}

	public List<MascotaDTO> getMascotas() {
		return mascotas;
	}

	public void setMascotas(List<MascotaDTO> mascotas) {
		this.mascotas = mascotas;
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
