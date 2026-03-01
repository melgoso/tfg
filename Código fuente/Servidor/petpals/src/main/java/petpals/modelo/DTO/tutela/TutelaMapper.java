package petpals.modelo.DTO.tutela;

import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import petpals.exceptions.EntityNotFoundException;
import petpals.exceptions.RepositoryException;
import petpals.modelo.Tutela;
import petpals.service.mascota.ServicioMascota;
import petpals.service.usuario.ServicioUsuario;

@Service
public class TutelaMapper {

	@Autowired
	private ServicioMascota servicioMascota;
	@Autowired
	private ServicioUsuario servicioUsuario;

	public TutelaDTO toDto(Tutela tutela) {

		TutelaDTO tutelaDTO = new TutelaDTO();

		BeanUtils.copyProperties(tutela, tutelaDTO);

		tutelaDTO.setFechaFin(tutela.getFechaFin());

		tutelaDTO.setUserId(tutela.getUser().getId());

		tutelaDTO.setMascotaId(tutela.getMascota().getId());

		tutelaDTO.setNombreMascota(tutela.getMascota().getNombre());

		tutelaDTO.setNombreUser(tutela.getUser().getNombre());

		tutelaDTO.setFotoMascota(tutela.getMascota().getFotos().get(0));

		return tutelaDTO;
	}

	public Tutela toEntity(TutelaDTO tutelaDTO) {

		Tutela tutela = new Tutela();

		BeanUtils.copyProperties(tutelaDTO, tutela);

		try {
			tutela.setMascota(servicioMascota.getMascota(tutelaDTO.getMascotaId()));
		} catch (RepositoryException e) {
			e.printStackTrace();
		} catch (EntityNotFoundException e) {
			e.printStackTrace();
		}

		try {
			tutela.setUser(servicioUsuario.getUsuario(tutelaDTO.getUserId()));
		} catch (RepositoryException e) {
			e.printStackTrace();
		} catch (EntityNotFoundException e) {
			e.printStackTrace();
		}

		return tutela;
	}

}
