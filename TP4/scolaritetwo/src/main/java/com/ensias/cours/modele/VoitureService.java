package com.ensias.cours.modele;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

@Service
public class VoitureService {
    
    @Autowired
    private VoitureRepo voitureRepository;
    
    public List<Voiture> getAllVoitures() {
        List<Voiture> voitures = new ArrayList<>();
        voitureRepository.findAll().forEach(voitures::add);
        return voitures;
    }
    
    public Optional<Voiture> getVoiture(Long id) {
        return voitureRepository.findById(id);
    }
    
    public void ajouterVoiture(Voiture voiture) {
        voitureRepository.save(voiture);
    }
    
    public void modifierVoiture(Long id, Voiture voiture) {
        voiture.setId(id);
        voitureRepository.save(voiture);
    }
    
    public void supprimerVoiture(Long id) {
        voitureRepository.deleteById(id);
    }
}