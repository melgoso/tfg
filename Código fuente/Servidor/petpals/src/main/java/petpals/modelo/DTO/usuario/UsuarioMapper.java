package petpals.modelo.DTO.usuario;

import java.util.stream.Collectors;

import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import petpals.modelo.Usuario;
import petpals.modelo.DTO.mascota.MascotaMapper;
import petpals.modelo.DTO.peticion.PeticionMapper;
import petpals.modelo.DTO.tutela.TutelaMapper;

@Service
public class UsuarioMapper {

	@Autowired
	MascotaMapper mapperMascota;
	@Autowired
	TutelaMapper mapperTutela;
	@Autowired
	PeticionMapper mapperPeticion;

	public UsuarioDTO toDto(Usuario user) {

		UsuarioDTO userDTO = new UsuarioDTO();

		BeanUtils.copyProperties(user, userDTO);

		return userDTO;
	}

	public Usuario toEntity(UsuarioDTO userDTO) {

		Usuario user = new Usuario();

		BeanUtils.copyProperties(userDTO, user);

		return user;
	}

	public Usuario signUpToEntity(UsuarioSignUpDTO signUpDTO) {

		Usuario user = new Usuario();

		BeanUtils.copyProperties(signUpDTO, user);

		return user;
	}

	public UsuarioExtendedDTO toExtendedDto(Usuario user) {

		UsuarioExtendedDTO userExtendedDTO = new UsuarioExtendedDTO();

		BeanUtils.copyProperties(user, userExtendedDTO);

		userExtendedDTO.setMascotasFavoritas(
				user.getFavoritas().stream().map(m -> mapperMascota.toDto(m)).collect(Collectors.toList()));

		userExtendedDTO.setPeticiones(
				user.getPeticiones().stream().map(p -> mapperPeticion.toDto(p)).collect(Collectors.toList()));

		userExtendedDTO
				.setTutelas(user.getTutelas().stream().map(t -> mapperTutela.toDto(t)).collect(Collectors.toList()));

		return userExtendedDTO;
	}

	public Usuario ExtendedtoEntity(UsuarioExtendedDTO userExtendedDTO) {

		Usuario user = new Usuario();

		BeanUtils.copyProperties(userExtendedDTO, user);

		user.setFavoritas(userExtendedDTO.getMascotasFavoritas().stream().map(m -> mapperMascota.toEntity(m))
				.collect(Collectors.toList()));

		user.setPeticiones(userExtendedDTO.getPeticiones().stream().map(p -> mapperPeticion.toEntity(p))
				.collect(Collectors.toList()));

		user.setTutelas(
				userExtendedDTO.getTutelas().stream().map(t -> mapperTutela.toEntity(t)).collect(Collectors.toList()));

		return user;
	}

}
