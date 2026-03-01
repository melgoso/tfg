package petpals.modelo;

import java.util.ArrayList;
import java.util.List;
import java.util.Objects;

import org.bson.BsonType;
import org.bson.codecs.pojo.annotations.BsonId;
import org.bson.codecs.pojo.annotations.BsonRepresentation;
import org.springframework.data.mongodb.core.mapping.Document;
import org.springframework.data.mongodb.core.mapping.DocumentReference;

@Document(collection = "Mascota")
public class Mascota {

	@BsonId
	@BsonRepresentation(BsonType.OBJECT_ID)
	private String id;
	private String nombre;
	private String especie;
	private String raza;
	private int edad;
	private Sexo sexo;
	private double peso;
	private String descripcion;
	private Estado estado;
	private boolean vacunado;
	private boolean desparasitado;
	private boolean esterilizado;
	private boolean microchip;
	private int likes;
	private List<String> fotos = new ArrayList<>();
	@DocumentReference(lazy = true)
	private Refugio refugio;
	@DocumentReference(lazy = true)
	private List<Tutela> tutelas = new ArrayList<>();
	@DocumentReference(lazy = true)
	private List<Peticion> peticiones = new ArrayList<>();

	public Mascota() {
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

	public String getEspecie() {
		return especie;
	}

	public void setEspecie(String especie) {
		this.especie = especie;
	}

	public String getRaza() {
		return raza;
	}

	public void setRaza(String raza) {
		this.raza = raza;
	}

	public Sexo getSexo() {
		return sexo;
	}

	public void setSexo(Sexo sexo) {
		this.sexo = sexo;
	}

	public String getDescripcion() {
		return descripcion;
	}

	public void setDescripcion(String descripcion) {
		this.descripcion = descripcion;
	}

	public Estado getEstado() {
		return estado;
	}

	public void setEstado(Estado estado) {
		this.estado = estado;
	}

	public Refugio getRefugio() {
		return refugio;
	}

	public void setRefugio(Refugio refugio) {
		this.refugio = refugio;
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

	public void addLike() {
		this.likes++;
	}

	public void removeLike() {
		this.likes--;
	}

	public int getEdad() {
		return edad;
	}

	public void setEdad(int edad) {
		this.edad = edad;
	}

	public double getPeso() {
		return peso;
	}

	public void setPeso(double peso) {
		this.peso = peso;
	}

	public boolean isVacunado() {
		return vacunado;
	}

	public void setVacunado(boolean vacunado) {
		this.vacunado = vacunado;
	}

	public boolean isDesparasitado() {
		return desparasitado;
	}

	public void setDesparasitado(boolean desparasitado) {
		this.desparasitado = desparasitado;
	}

	public boolean isEsterilizado() {
		return esterilizado;
	}

	public void setEsterilizado(boolean esterilizado) {
		this.esterilizado = esterilizado;
	}

	public boolean isMicrochip() {
		return microchip;
	}

	public void setMicrochip(boolean microchip) {
		this.microchip = microchip;
	}

	public int getLikes() {
		return likes;
	}

	public void setLikes(int likes) {
		this.likes = likes;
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

	public List<String> getFotos() {
		return fotos;
	}

	public void setFotos(List<String> fotos) {
		this.fotos = fotos;
	}

	public void addFoto(String ruta) {
		this.fotos.add(ruta);
	}

	@Override
	public boolean equals(Object obj) {
		if (this == obj)
			return true;
		if (obj == null)
			return false;
		if (getClass() != obj.getClass())
			return false;
		Mascota other = (Mascota) obj;
		return Objects.equals(id, other.id);
	}

	@Override
	public String toString() {
		return "Mascota [id=" + id + ", nombre=" + nombre + ", especie=" + especie + ", raza=" + raza + ", edad=" + edad
				+ ", sexo=" + sexo + ", peso=" + peso + ", descripcion=" + descripcion + ", estado=" + estado
				+ ", vacunado=" + vacunado + ", desparasitado=" + desparasitado + ", esterilizado=" + esterilizado
				+ ", microchip=" + microchip + ", likes=" + likes + ", refugio=" + refugio.getNombre() + "]";
	}

}
