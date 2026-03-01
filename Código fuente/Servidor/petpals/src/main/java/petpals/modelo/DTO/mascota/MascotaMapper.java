package petpals.modelo.DTO.mascota;

import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import petpals.exceptions.EntityNotFoundException;
import petpals.exceptions.RepositoryException;
import petpals.modelo.Mascota;
import petpals.service.refugio.ServicioRefugio;

@Service
public class MascotaMapper {

	@Autowired
	private ServicioRefugio servicioRefugio;

	public MascotaDTO toDto(Mascota mascota) {

		MascotaDTO mascotaDTO = new MascotaDTO();

		BeanUtils.copyProperties(mascota, mascotaDTO);

		mascotaDTO.setIdRefugio(mascota.getRefugio().getId());

		mascotaDTO.setNombreRefugio(mascota.getRefugio().getNombre());

		mascotaDTO.setUbicacion(mascota.getRefugio().getUbicacion());

		return mascotaDTO;
	}

	public Mascota toEntity(MascotaDTO mascotaDTO) {

		Mascota mascota = new Mascota();

		BeanUtils.copyProperties(mascotaDTO, mascota);

		try {
			mascota.setRefugio(servicioRefugio.getRefugio(mascotaDTO.getIdRefugio()));
		} catch (RepositoryException e) {
			e.printStackTrace();
		} catch (EntityNotFoundException e) {
			e.printStackTrace();
		}

		return mascota;
	}

}
