package petpals.modelo;

import java.util.Objects;

import org.bson.BsonType;
import org.bson.codecs.pojo.annotations.BsonId;
import org.bson.codecs.pojo.annotations.BsonRepresentation;
import org.springframework.data.mongodb.core.mapping.Document;

@Document(collection = "Peticion")
public class Peticion {

	@BsonId
	@BsonRepresentation(BsonType.OBJECT_ID)
	private String id;
	private String usuarioId;
	private String mascotaId;
	private String telefono;
	private boolean tutela; // true: adoptar, false:acoger
	private String mensaje;
	
	public Peticion() {
		
	}

	public String getId() {
		return id;
	}

	public void setId(String id) {
		this.id = id;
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

	@Override
	public boolean equals(Object obj) {
		if (this == obj)
			return true;
		if (obj == null)
			return false;
		if (getClass() != obj.getClass())
			return false;
		Peticion other = (Peticion) obj;
		return Objects.equals(id, other.id);
	}

	@Override
	public String toString() {
		return "Peticion [id=" + id + ", usuario=" + usuarioId + ", mascota=" + mascotaId + ", telefono=" + telefono
				+ ", tutela=" + tutela + ", mensaje=" + mensaje + "]";
	}

}
