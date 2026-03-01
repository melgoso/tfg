package petpals.modelo;

import java.time.LocalDate;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.bson.BsonType;
import org.bson.codecs.pojo.annotations.BsonId;
import org.bson.codecs.pojo.annotations.BsonRepresentation;
import org.springframework.data.mongodb.core.mapping.Document;
import org.springframework.data.mongodb.core.mapping.DocumentReference;

@Document(collection = "Refugio")
public class Refugio extends User {

	@BsonId
	@BsonRepresentation(BsonType.OBJECT_ID)
	private String id;
	private String nombre;
	private String descripcion;
	private LocalDate fechaAlta;
	private Map<Redes, String> contacto = new HashMap<>();
	private String nombreResponsable;
	private String dniResponsable;
	@DocumentReference(lazy = true)
	private List<Mascota> mascotas = new ArrayList<>();
	@DocumentReference(lazy = true)
	private List<Tutela> adopciones = new ArrayList<>();
	@DocumentReference(lazy = true)
	private List<Tutela> acogidas = new ArrayList<>();

	public Refugio() {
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

	public Map<Redes, String> getContacto() {
		return contacto;
	}

	public void setContacto(Map<Redes, String> contacto) {
		this.contacto = contacto;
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

	public List<Mascota> getMascotas() {
		return mascotas;
	}

	public void setMascotas(List<Mascota> mascotas) {
		this.mascotas = mascotas;
	}

	public void addMascota(Mascota mascota) {
		this.mascotas.add(mascota);
	}

	public void removeMascota(Mascota mascota) {
		this.mascotas.remove(mascota);
	}

	public List<Tutela> getAdopciones() {
		return adopciones;
	}

	public void setAdopciones(List<Tutela> adopciones) {
		this.adopciones = adopciones;
	}

	public void addAdopcion(Tutela adopcion) {
		this.adopciones.add(adopcion);
	}

	public List<Tutela> getAcogidas() {
		return acogidas;
	}

	public void setAcogidas(List<Tutela> acogidas) {
		this.acogidas = acogidas;
	}

	public void addAcogida(Tutela acogida) {
		this.acogidas.add(acogida);
	}

	@Override
	public String toString() {
		return "Refugio [id=" + id + ", nombre=" + nombre + ", descripción=" + descripcion + ", fechaAlta=" + fechaAlta
				+ ", contacto=" + contacto + ", nombreResponsable=" + nombreResponsable + ", dniResponsable="
				+ dniResponsable + ", getEmail()=" + getEmail() + ", getUbicacion()=" + getUbicacion() + "]";
	}

}
