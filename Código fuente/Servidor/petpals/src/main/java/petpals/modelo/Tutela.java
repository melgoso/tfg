package petpals.modelo;

import java.time.LocalDate;

import org.bson.BsonType;
import org.bson.codecs.pojo.annotations.BsonId;
import org.bson.codecs.pojo.annotations.BsonRepresentation;
import org.springframework.data.mongodb.core.mapping.Document;
import org.springframework.data.mongodb.core.mapping.DocumentReference;

@Document(collection = "Tutela")
public class Tutela {

	@BsonId
	@BsonRepresentation(BsonType.OBJECT_ID)
	private String id;
	private LocalDate fechaComienzo;
	private LocalDate fechaFin;
	@DocumentReference(lazy = true)
	private Usuario user;
	@DocumentReference(lazy = true)
	private Mascota mascota;
	private TipoTutela tipoCustodia;
	
	public Tutela() {
	}

	public Tutela(Usuario user, Mascota mascota, TipoTutela tipoCustodia) {
		this.user = user;
		this.mascota = mascota;
		this.tipoCustodia = tipoCustodia;
		this.fechaComienzo = LocalDate.now();
		this.fechaFin = null;
	}

	public boolean isActiva() {
		return fechaFin == null || fechaFin.isAfter(LocalDate.now());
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

	public Usuario getUser() {
		return user;
	}

	public void setUser(Usuario user) {
		this.user = user;
	}

	public Mascota getMascota() {
		return mascota;
	}

	public void setMascota(Mascota mascota) {
		this.mascota = mascota;
	}

	public TipoTutela getTipoCustodia() {
		return tipoCustodia;
	}

	public void setTipoCustodia(TipoTutela tipoCustodia) {
		this.tipoCustodia = tipoCustodia;
	}

	@Override
	public String toString() {
		return "Tutela [id=" + id + ", fechaComienzo=" + fechaComienzo + ", fechaFin=" + fechaFin + ", user="
				+ user.getEmail() + ", mascota=[id=" + mascota.getId() + ", nombre=" + mascota.getNombre()
				+ "], tipoCustodia=" + tipoCustodia + "]";
	}

}
