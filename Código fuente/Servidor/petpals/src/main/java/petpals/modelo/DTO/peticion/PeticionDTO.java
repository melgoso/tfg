package petpals.modelo.DTO.peticion;

import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.Pattern;

public class PeticionDTO {

	private String id;
	@NotEmpty(message="El id del usuario no debe estar vacío.")
	private String usuarioId;
	@NotEmpty(message="El id de la mascota no debe estar vacío.")
	private String mascotaId;
	@NotEmpty(message="El teléfono no debe estar vacío.")
	@Pattern(regexp = "\\d{9}", message="El número de teléfono debe estar compuesto por 9 dígitos.")
	private String telefono;
	private boolean tutela; // true: adoptar, false:acoger
	private String mensaje;
	
	private String nombreUser;
	private String nombreMascota;
	private String fotoMascota;

	public String getId() {
		return id;
	}

	public void setId(String id) {
		this.id = id;
	}

	public String getUsuarioId() {
		return usuarioId;
	}

	public void setUsuarioId(String usuarioId) {
		this.usuarioId = usuarioId;
	}

	public String getMascotaId() {
		return mascotaId;
	}

	public void setMascotaId(String mascotaId) {
		this.mascotaId = mascotaId;
	}

	public String getTelefono() {
		return telefono;
	}

	public void setTelefono(String telefono) {
		this.telefono = telefono;
	}

	public boolean isTutela() {
		return tutela;
	}

	public void setTutela(boolean tutela) {
		this.tutela = tutela;
	}

	public String getMensaje() {
		return mensaje;
	}

	public void setMensaje(String mensaje) {
		this.mensaje = mensaje;
	}

	public String getNombreUser() {
		return nombreUser;
	}

	public void setNombreUser(String nombreUser) {
		this.nombreUser = nombreUser;
	}

	public String getNombreMascota() {
		return nombreMascota;
	}

	public void setNombreMascota(String nombreMascota) {
		this.nombreMascota = nombreMascota;
	}

	public String getFotoMascota() {
		return fotoMascota;
	}

	public void setFotoMascota(String fotoMascota) {
		this.fotoMascota = fotoMascota;
	}

}
