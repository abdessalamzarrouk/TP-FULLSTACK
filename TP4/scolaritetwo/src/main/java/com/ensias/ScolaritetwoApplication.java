package com.ensias;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;

import com.ensias.cours.modele.Proprietaire;
import com.ensias.cours.modele.ProprietaireRepo;
import com.ensias.cours.modele.Voiture;
import com.ensias.cours.modele.VoitureRepo;

@SpringBootApplication
public class ScolaritetwoApplication {

    @Autowired
    private VoitureRepo voitureRepo;
    public static void main(String[] args) {
        SpringApplication.run(ScolaritetwoApplication.class, args);
    }
    @Bean
    CommandLineRunner runner(ProprietaireRepo proprietaireRepo) {
    return args -> {
         Proprietaire proprietaire1 = new Proprietaire("Ali", "Hassan");
            Proprietaire proprietaire2 = new Proprietaire("Najat", "Bani");

        proprietaireRepo.save(proprietaire1);
        proprietaireRepo.save(proprietaire2);

            voitureRepo.save(new Voiture("Toyota", "Corolla", "Grise", "A-1-9090", 2018, 95000, proprietaire1));
            voitureRepo.save(new Voiture("Ford", "Fiesta", "Rouge", "A-2-8090", 2015, 90000, proprietaire1));
            voitureRepo.save(new Voiture("Honda", "CRV", "Bleu", "A-3-7090", 2016, 140000, proprietaire2));
        };

    }
}
