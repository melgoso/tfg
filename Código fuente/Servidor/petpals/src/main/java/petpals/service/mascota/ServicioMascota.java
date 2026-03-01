package petpals.service.mascota;

import java.io.File;
import java.util.List;
import java.util.Optional;
import java.util.UUID;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import petpals.exceptions.EntityNotFoundException;
import petpals.exceptions.RepositoryException;
import petpals.modelo.Estado;
import petpals.modelo.Mascota;
import petpals.modelo.Peticion;
import petpals.modelo.Sexo;
import petpals.modelo.Tamaño;
import petpals.modelo.TipoTutela;
import petpals.modelo.Tutela;
import petpals.repository.RepositorioMascota;
import petpals.repository.RepositorioTutela;
import petpals.service.refugio.ServicioRefugio;

@Service
public class ServicioMascota implements IServicioMascota {

	@Autowired
	private RepositorioMascota repositorio;
	@Autowired
	private RepositorioTutela repositorioTutela;
	@Autowired
	private ServicioRefugio servicioRefugio;    
	@Value("${upload.path.mascota}")
	private String upload_path;
	private final static String INVALID_ID_MESSAGE = "el id proporcionado no es válido, no debe ser nulo o estar en blanco.";

	@PreAuthorize("@auth.isRefugioAuthorizedById(#mascota.refugio.id)")
	public Mascota registrarMascota(Mascota mascota, List<MultipartFile> fotos)
			throws RepositoryException, EntityNotFoundException, 
			IllegalStateException, java.io.IOException {

		if (fotos != null && fotos.size() > 0)
			for (MultipartFile foto : fotos) {
				try {
					String fotoFileName = UUID.randomUUID().toString() + "_" + foto.getOriginalFilename();
					String filePath = upload_path + fotoFileName;
					File fotoFile = new File(filePath);
					foto.transferTo(fotoFile);
					mascota.addFoto(fotoFileName);
				} catch (IllegalStateException | java.io.IOException e) {
					throw e;
				}
			}
		else
			mascota.addFoto("default.jpg");

		Mascota m = repositorio.save(mascota);

		servicioRefugio.anadirMascota(m, m.getRefugio().getId());

		return m;
	}

	public Mascota getMascota(String idMascota) throws RepositoryException, EntityNotFoundException {

		if (idMascota == null || idMascota.isBlank())
			throw new IllegalArgumentException(INVALID_ID_MESSAGE);

		Optional<Mascota> result = this.repositorio.findById(idMascota);

		if (!result.isPresent())
			throw new EntityNotFoundException("La entidad con id " + idMascota + " no ha sido encontrada.");

		return result.get();
	}

	@PreAuthorize("@auth.isRefugioAuthorizedById(#mascota.refugio.id)")
	public void updateMascota(Mascota mascota) throws RepositoryException, EntityNotFoundException {

		// Se puede modificar: nombre, edad, peso, descripcion, sexo, vacunado,
		// desparasitado,
		// microchip y esterilizado
		Mascota mascotaBD = this.getMascota(mascota.getId());

		mascotaBD.setNombre(mascota.getNombre());

		mascotaBD.setEdad(mascota.getEdad());

		mascotaBD.setPeso(mascota.getPeso());

		mascotaBD.setDescripcion(mascota.getDescripcion());

		mascotaBD.setSexo(mascota.getSexo());

		mascotaBD.setVacunado(mascota.isVacunado());

		mascotaBD.setDesparasitado(mascota.isDesparasitado());

		mascotaBD.setMicrochip(mascota.isMicrochip());

		mascotaBD.setEsterilizado(mascota.isEsterilizado());

		repositorio.save(mascotaBD);
	}

	@PreAuthorize("@auth.isRefugioAuthorizedByMascotaId(#idMascota)")
	public boolean setEstado(String idMascota, Estado estado) throws RepositoryException, EntityNotFoundException {

		if (idMascota == null || idMascota.isBlank())
			throw new IllegalArgumentException(INVALID_ID_MESSAGE);

		if (estado == null)
			throw new IllegalArgumentException("Debe proporcionarse un estado válido.");

		Mascota mascota = this.getMascota(idMascota);

		if (mascota.getEstado().equals(Estado.ACOGIDO) || mascota.getEstado().equals(Estado.ADOPTADO))
			return false;

		mascota.setEstado(estado);

		this.repositorio.save(mascota);

		return true;
	}

	@PreAuthorize("@auth.isRefugioAuthorizedByMascotaId(#idMascota)")
	public boolean anadirTutela(String idMascota, Tutela tutela) throws RepositoryException, EntityNotFoundException {

		if (idMascota == null || idMascota.isBlank())
			throw new IllegalArgumentException(INVALID_ID_MESSAGE);

		if (tutela == null)
			throw new IllegalArgumentException("Debe proporcionarse un estado válido.");

		Mascota mascota = this.getMascota(idMascota);

		mascota.setEstado(tutela.getTipoCustodia().equals(TipoTutela.ACOGIDA) ? Estado.ACOGIDO : Estado.ADOPTADO);

		mascota.addTutela(tutela);

		servicioRefugio.anadirTutela(mascota.getRefugio().getId(), tutela);

		this.repositorio.save(mascota);

		return true;
	}

	@PreAuthorize("@auth.isRefugioAuthorizedByMascotaId(#idMascota)")
	public boolean finalizarTutela(String idMascota) throws RepositoryException, EntityNotFoundException {

		if (idMascota == null || idMascota.isBlank())
			throw new IllegalArgumentException(INVALID_ID_MESSAGE);

		Mascota mascota = this.getMascota(idMascota);

		mascota.setEstado(Estado.NORMAL);

		this.repositorio.save(mascota);

		return true;
	}

	@PreAuthorize("@auth.isRefugioAuthorizedByMascotaId(#idMascota)")
	public void removeMascota(String idMascota) throws RepositoryException, EntityNotFoundException {

		if (idMascota == null || idMascota.isBlank())
			throw new IllegalArgumentException(INVALID_ID_MESSAGE);

		Mascota mascota = this.getMascota(idMascota);

		if (mascota.getEstado().equals(Estado.ADOPTADO) || mascota.getEstado().equals(Estado.ACOGIDO))
			throw new IllegalStateException("La mascota se encuentra actualmente bajo tutela, no puede ser eliminada.");

		this.repositorioTutela.findByMascotaId(idMascota).stream()
				.forEach(tutela -> this.repositorioTutela.delete(tutela));

		this.repositorio.deleteById(idMascota);
	}

	public boolean isDisponible(String idMascota) throws RepositoryException, EntityNotFoundException {

		if (idMascota == null || idMascota.isBlank())
			throw new IllegalArgumentException(INVALID_ID_MESSAGE);

		Mascota mascota = this.getMascota(idMascota);

		return (mascota.getEstado().equals(Estado.NORMAL) || mascota.getEstado().equals(Estado.OLVIDADO)
				|| mascota.getEstado().equals(Estado.URGENTE));
	}

	public void addLike(String idMascota) throws RepositoryException, EntityNotFoundException {

		if (idMascota == null || idMascota.isBlank())
			throw new IllegalArgumentException(INVALID_ID_MESSAGE);

		Mascota mascota = this.getMascota(idMascota);

		mascota.addLike();

		repositorio.save(mascota);
	}

	public void removeLike(String idMascota) throws RepositoryException, EntityNotFoundException {

		if (idMascota == null || idMascota.isBlank())
			throw new IllegalArgumentException(INVALID_ID_MESSAGE);

		Mascota mascota = this.getMascota(idMascota);

		mascota.removeLike();

		repositorio.save(mascota);
	}

	public List<Mascota> findMascotasByFiltros(String especie, Tamaño tamaño, Sexo sexo, Estado estado,
			String nombreRefugio, String pais) throws RepositoryException {

		List<Mascota> filtro = null;

		filtro = this.repositorio.findAll();

		// Filtro para seleccionar a los que no estás acogidos o adoptados
		filtro = filtro.stream()
				.filter(m -> (!m.getEstado().equals(Estado.ADOPTADO) && !m.getEstado().equals(Estado.ACOGIDO)))
				.collect(Collectors.toList());

		// Filtro para la especie
		if (especie != null)
			filtro = filtro.stream().filter(m -> (m.getEspecie().equals(especie))).collect(Collectors.toList());

		// Filtro para el sexo
		if (sexo != null)
			filtro = filtro.stream().filter(m -> (m.getSexo().equals(sexo))).collect(Collectors.toList());

		// Filtro para el estado
		if (estado != null)
			filtro = filtro.stream().filter(m -> (m.getEstado().equals(estado))).collect(Collectors.toList());

		// Filtro para el tamano
		if (tamaño != null) {
			int max, min;
			switch (tamaño) {
			case MINIATURA: {
				min = 0;
				max = 5;
				break;
			}
			case PEQUENO: {
				min = 6;
				max = 10;
				break;
			}
			case MEDIANO: {
				min = 11;
				max = 25;
				break;
			}
			case GRANDE: {
				min = 26;
				max = 45;
				break;
			}
			case GIGANTE: {
				min = 46;
				max = 100;
				break;
			}
			default: {
				min = 0;
				max = 100;
				break;
			}
			}

			// Filtro para el tamaño
			filtro = filtro.stream().filter(m -> ((m.getPeso() >= min) && (m.getPeso() <= max)))
					.collect(Collectors.toList());
		}

		// Filtro para el pais
		if (pais != null) {
			filtro = filtro.stream().filter(m -> {
				String ubicacionMascota = m.getRefugio().getUbicacion();
				return ubicacionMascota.endsWith(pais);
			}).collect(Collectors.toList());
		}

		// Filtro para el nombre del refugio
		return nombreRefugio != null ? filtro.stream().filter(m -> m.getRefugio().getNombre().equals(nombreRefugio))
				.collect(Collectors.toList()) : filtro;
	}

	public void addPeticion(Peticion peticion) throws RepositoryException, EntityNotFoundException {

		Mascota mascota = this.getMascota(peticion.getMascotaId());

		mascota.addPeticion(peticion);

		this.repositorio.save(mascota);
	}

	public boolean isPeticionDisponible(Peticion peticion) throws RepositoryException, EntityNotFoundException {

		Mascota mascota = this.getMascota(peticion.getMascotaId());

		for (Peticion p : mascota.getPeticiones())
			if (p.getUsuarioId().equals(peticion.getUsuarioId()))
				return false;

		return true;
	}

	public void cancelarPeticion(Peticion peticion) throws RepositoryException, EntityNotFoundException {

		Mascota mascota = this.getMascota(peticion.getMascotaId());

		mascota.removePeticion(peticion);

		this.repositorio.save(mascota);

	}

}
