package petpals.security;

import java.util.ArrayList;
import java.util.Objects;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

import petpals.modelo.User;
import petpals.repository.RepositorioRefugio;
import petpals.repository.RepositorioUsuario;

@Service
public class CustomerDetailsService implements UserDetailsService {

	@Autowired
	private RepositorioUsuario repoUsuario;

	@Autowired
	private RepositorioRefugio repoRefugio;

	private User userDetail = null;

	public UserDetails loadUserByUsername(String idUsuario) throws UsernameNotFoundException {

		userDetail = repoUsuario.findByEmail(idUsuario);

		if (Objects.isNull(userDetail))
			userDetail = repoRefugio.findByEmail(idUsuario);

		if (!Objects.isNull(userDetail))
			return new org.springframework.security.core.userdetails.User(userDetail.getEmail(),
					userDetail.getContrasena(), new ArrayList<>());
		else
			throw new UsernameNotFoundException("El usuario no existe.");
	}

}
