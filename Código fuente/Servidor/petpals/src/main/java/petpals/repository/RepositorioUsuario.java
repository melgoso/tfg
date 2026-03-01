package petpals.repository;

import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;
import petpals.modelo.Usuario;

@Repository
public interface RepositorioUsuario extends MongoRepository<Usuario, String> {

	public Usuario findByEmail(String email);

	public boolean existsByEmail(String email);

}
