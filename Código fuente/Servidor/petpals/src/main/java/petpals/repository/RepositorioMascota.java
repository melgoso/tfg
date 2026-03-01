package petpals.repository;

import petpals.modelo.Estado;
import petpals.modelo.Mascota;
import petpals.modelo.Sexo;

import java.util.List;

import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface RepositorioMascota extends MongoRepository<Mascota, String> {

	List<Mascota> findByEspecie(String especie);

	List<Mascota> findBySexo(Sexo sexo);

	List<Mascota> findByEstado(Estado estado);

}
