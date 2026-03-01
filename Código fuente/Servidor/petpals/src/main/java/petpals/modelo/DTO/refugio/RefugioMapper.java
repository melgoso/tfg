package petpals.modelo.DTO.refugio;

import java.util.stream.Collectors;

import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import petpals.exceptions.EntityNotFoundException;
import petpals.exceptions.RepositoryException;
import petpals.modelo.Refugio;
import petpals.modelo.DTO.mascota.MascotaMapper;

@Service
public class RefugioMapper {

	@Autowired
	MascotaMapper mascotasMapper;

	public RefugioDTO toDto(Refugio refugio) {

		RefugioDTO refugioDTO = new RefugioDTO();

		BeanUtils.copyProperties(refugio, refugioDTO);

		return refugioDTO;
	}

	public Refugio toEntity(RefugioDTO refugioDTO) throws RepositoryException, EntityNotFoundException {

		Refugio refugio = new Refugio();

		BeanUtils.copyProperties(refugioDTO, refugio);

		return refugio;
	}

	public Refugio signUpDTOtoEntity(RefugioSignUpDTO refugioDTO) throws RepositoryException, EntityNotFoundException {

		Refugio refugio = new Refugio();

		BeanUtils.copyProperties(refugioDTO, refugio);

		return refugio;
	}

	public RefugioExtendedDTO toExtendedDto(Refugio refugio) throws RepositoryException, EntityNotFoundException {

		RefugioExtendedDTO refugioExtended = new RefugioExtendedDTO();

		BeanUtils.copyProperties(refugio, refugioExtended);

		refugioExtended
				.setMascotas(refugio.getMascotas().stream().map(m -> mascotasMapper.toDto(m))
						.collect(Collectors.toList()));

		refugioExtended.setNumAcogidas(refugio.getAcogidas().size());

		refugioExtended.setNumAdopciones(refugio.getAdopciones().size());

		return refugioExtended;
	}

}
