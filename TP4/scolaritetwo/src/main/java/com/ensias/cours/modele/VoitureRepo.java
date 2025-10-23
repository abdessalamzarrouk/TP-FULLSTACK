package com.ensias.cours.modele;
import org.springframework.data.repository.CrudRepository;
import org.springframework.data.repository.query.Param;

import java.util.List;


public interface VoitureRepo extends CrudRepository<Voiture, Long> {
        // Lister Voitures par modèle
    List<Voiture> findByModele(@Param("modele") String modele);

    // Lister Voitures par couleur
    List<Voiture> findByCouleur(@Param("couleur") String couleur);
}