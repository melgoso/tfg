package petpals.modelo.DTO.mascota;

import petpals.modelo.Estado;
import petpals.modelo.Sexo;

import java.util.List;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

public class MascotaDTO {

	private String id;

	@NotEmpty(message = "El nombre de la mascota no debe estar vacío.")
	@Size(min = 3, message = "El nombre de la mascota debe tener al menos 3 caracteres.")
	private String nombre;

	@NotEmpty(message = "La especie de la mascota no debe estar vacía.")
	private String especie;

	@NotEmpty(message = "La raza de la mascota no debe estar vacía.")
	private String raza;

	@NotNull(message = "La edad de la mascota no debe estar vacía.")
	@Min(value = 0, message = "La edad debe ser como mínimo de 0 años.")
	@Max(value = 100, message = "La edad debe ser como máximo de 100 años.")
	private int edad;

	@NotNull(message = "El sexo de la mascota no debe estar vacío.")
	private Sexo sexo;

	@NotNull(message = "El peso de la mascota no debe estar vacío.")
	@Min(value = 0, message = "El peso debe ser como mínimo de 0 kilos.")
	@Max(value = 100, message = "El peso debe ser como máximo de 100 kilos.")
	private double peso;

	@NotEmpty(message = "La descripción de la mascota no debe estar vacía.")
	@Size(min = 30, message = "Se debe proporcionar una descripción de la mascota de al menos 30 caracteres.")
	private String descripcion;

	@NotNull(message = "El estado de la mascota no debe estar vacío.")
	private Estado estado;

	private boolean vacunado;
	private boolean desparasitado;
	private boolean esterilizado;
	private boolean microchip;
	private int likes;

	@NotNull(message = "Las fotos de la mascota no deben ser nulas.")
	private List<String> fotos;

	@NotEmpty(message = "El id del refugio de la mascota no debe estar vacío.")
	private String idRefugio;

	private String nombreRefugio;
	private String ubicacion;

	public MascotaDTO() {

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

	public int getEdad() {
		return edad;
	}

	public void setEdad(int edad) {
		this.edad = edad;
	}

	public Sexo getSexo() {
		return sexo;
	}

	public void setSexo(Sexo sexo) {
		this.sexo = sexo;
	}

	public double getPeso() {
		return peso;
	}

	public void setPeso(double peso) {
		this.peso = peso;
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

	public String getIdRefugio() {
		return idRefugio;
	}

	public void setIdRefugio(String idRefugio) {
		this.idRefugio = idRefugio;
	}

	public String getNombreRefugio() {
		return nombreRefugio;
	}

	public void setNombreRefugio(String nombreRefugio) {
		this.nombreRefugio = nombreRefugio;
	}

	public String getUbicacion() {
		return ubicacion;
	}

	public void setUbicacion(String ubicacion) {
		this.ubicacion = ubicacion;
	}

	public List<String> getFotos() {
		return fotos;
	}

	public void setFotos(List<String> fotos) {
		this.fotos = fotos;
	}

}
