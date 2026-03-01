package petpals.modelo.DTO.tutela;

import java.time.LocalDate;

import jakarta.validation.constraints.NotEmpty;
import petpals.modelo.TipoTutela;

public class TutelaDTO {

	private String id;
	@NotEmpty
	private LocalDate fechaComienzo;
	private LocalDate fechaFin;
	@NotEmpty
	private String userId;
	@NotEmpty
	private String mascotaId; 
	@NotEmpty
	private TipoTutela tipoCustodia;
	
	private String nombreUser;
	private String nombreMascota;
	private String fotoMascota;

	public TutelaDTO() {

	}

	public String getId() {
		return id;
	}

	public void setId(String id) {
		this.id = id;
	}

	public LocalDate getFechaComienzo() {
		return fechaComienzo;
	}

	public void setFechaComienzo(LocalDate fechaComienzo) {
		this.fechaComienzo = fechaComienzo;
	}

	public LocalDate getFechaFin() {
		return fechaFin;
	}

	public void setFechaFin(LocalDate fechaFin) {
		this.fechaFin = fechaFin;
	}

	public String getUserId() {
		return userId;
	}

	public void setUserId(String userId) {
		this.userId = userId;
	}

	public String getMascotaId() {
		return mascotaId;
	}

	public void setMascotaId(String mascotaId) {
		this.mascotaId = mascotaId;
	}

	public TipoTutela getTipoCustodia() {
		return tipoCustodia;
	}

	public void setTipoCustodia(TipoTutela tipoCustodia) {
		this.tipoCustodia = tipoCustodia;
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
