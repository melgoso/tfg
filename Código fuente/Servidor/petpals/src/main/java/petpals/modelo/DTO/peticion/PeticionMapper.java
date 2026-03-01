package petpals.modelo.DTO.peticion;

import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import petpals.exceptions.EntityNotFoundException;
import petpals.exceptions.RepositoryException;
import petpals.modelo.Mascota;
import petpals.modelo.Peticion;
import petpals.modelo.Usuario;
import petpals.service.mascota.ServicioMascota;
import petpals.service.usuario.ServicioUsuario;

@Service
public class PeticionMapper {

	@Autowired
	private ServicioMascota servicioMascota;
	@Autowired
	private ServicioUsuario servicioUsuario;

	public PeticionDTO toDto(Peticion peticion) {

		PeticionDTO peticionDTO = new PeticionDTO();

		BeanUtils.copyProperties(peticion, peticionDTO);

		peticionDTO.setUsuarioId(peticion.getUsuarioId());

		peticionDTO.setMascotaId(peticion.getMascotaId());

		Mascota mascota = null;
		Usuario usuario = null;

		try {
			mascota = servicioMascota.getMascota(peticion.getMascotaId());
			usuario = servicioUsuario.getUsuario(peticion.getUsuarioId());
		} catch (RepositoryException | EntityNotFoundException e) {
			e.printStackTrace();
		}

		peticionDTO.setNombreMascota(mascota.getNombre());

		peticionDTO.setNombreUser(usuario.getNombre());

		peticionDTO.setFotoMascota(mascota.getFotos().get(0));

		return peticionDTO;
	}

	public Peticion toEntity(PeticionDTO peticionDTO) {

		Peticion peticion = new Peticion();

		BeanUtils.copyProperties(peticionDTO, peticion);

		peticion.setMascotaId(peticionDTO.getMascotaId());

		peticion.setUsuarioId(peticionDTO.getUsuarioId());

		return peticion;
	}

}
