package petpals.modelo;

import java.util.ArrayList;
import java.util.List;

import org.bson.BsonType;
import org.bson.codecs.pojo.annotations.BsonRepresentation;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import org.springframework.data.mongodb.core.mapping.DocumentReference;

@Document(collection = "Usuario")
public class Usuario extends User {

	@Id
	@BsonRepresentation(BsonType.OBJECT_ID)
	private String id;
	private String nombre;
	private String apellidos;
	private int edad;
	@DocumentReference(lazy = true)
	private List<Tutela> tutelas = new ArrayList<>();
	@DocumentReference(lazy = true)
	private List<Mascota> favoritas = new ArrayList<>();
	@DocumentReference(lazy = true)
	private List<Peticion> peticiones = new ArrayList<>();

	public Usuario() {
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

	public int getEdad() {
		return edad;
	}

	public void setEdad(int edad) {
		this.edad = edad;
	}

	public List<Tutela> getTutelas() {
		return tutelas;
	}

	public void setTutelas(List<Tutela> tutelas) {
		this.tutelas = tutelas;
	}

	public void addTutela(Tutela tutela) {
		this.tutelas.add(tutela);
	}

	public List<Mascota> getFavoritas() {
		return favoritas;
	}

	public void setFavoritas(List<Mascota> favoritas) {
		this.favoritas = favoritas;
	}

	public void addFavorita(Mascota mascota) {
		if (!favoritas.contains(mascota))
			favoritas.add(mascota);
	}

	public boolean removeFavorita(String idMascota) {
		return favoritas.removeIf(mascota -> idMascota.equals(mascota.getId()));
	}

	public List<Peticion> getPeticiones() {
		return peticiones;
	}

	public void setPeticiones(List<Peticion> peticiones) {
		this.peticiones = peticiones;
	}

	public void addPeticion(Peticion peticion) {
		this.peticiones.add(peticion);
	}

	public void removePeticion(Peticion peticion) {
		this.peticiones.remove(peticion);
	}

	@Override
	public String toString() {
		return "Usuario [id=" + id + ", nombre=" + nombre + ", apellidos=" + apellidos + ", edad=" + edad
				+ ", getEmail()=" + getEmail() + ", getUbicacion()=" + getUbicacion() + "]";
	}

}
