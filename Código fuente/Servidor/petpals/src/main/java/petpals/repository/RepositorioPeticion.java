package petpals.repository;

import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import petpals.modelo.Peticion;

@Repository
public interface RepositorioPeticion  extends MongoRepository<Peticion, String> {

}
