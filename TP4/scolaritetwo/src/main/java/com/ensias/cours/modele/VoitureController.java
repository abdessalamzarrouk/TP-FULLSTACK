package com.ensias.cours.modele;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@CrossOrigin(origins = "http://localhost:3001")
public class VoitureController {
    
    @Autowired
    private VoitureRepo voitureRepo;
    
    @RequestMapping("/voitures")
    public Iterable<Voiture> getVoitures(){
        return voitureRepo.findAll();
    }

    @RequestMapping(value = "/voitures", method = RequestMethod.POST)
    public ResponseEntity<Voiture> addVoiture(@RequestBody Voiture newVoiture) {
        Voiture savedVoiture = voitureRepo.save(newVoiture);
        return new ResponseEntity<>(savedVoiture, HttpStatus.CREATED);
    }

    @DeleteMapping("/voitures/{id}") 
    public ResponseEntity<Void> deleteVoiture(@PathVariable("id") Long id) {

        voitureRepo.deleteById(id);

        return new ResponseEntity<>(HttpStatus.NO_CONTENT); 
    }
}