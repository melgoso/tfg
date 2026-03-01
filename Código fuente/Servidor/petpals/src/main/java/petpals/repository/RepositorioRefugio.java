package petpals.repository;

import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import petpals.modelo.Refugio;

@Repository
public interface RepositorioRefugio extends MongoRepository<Refugio, String> {

	public Refugio findByEmail(String email);

	public boolean existsByEmail(String email);

}
