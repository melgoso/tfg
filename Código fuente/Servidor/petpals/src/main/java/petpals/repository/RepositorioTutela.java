package petpals.repository;

import java.util.List;

import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.data.mongodb.repository.Query;
import org.springframework.stereotype.Repository;

import petpals.modelo.Tutela;

@Repository
public interface RepositorioTutela extends MongoRepository<Tutela, String> {
	
    @Query("{'mascota.id': ?0}")
    List<Tutela> findByMascotaId(String mascotaId);

}
