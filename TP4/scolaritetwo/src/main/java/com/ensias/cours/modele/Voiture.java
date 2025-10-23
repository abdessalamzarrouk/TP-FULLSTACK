package com.ensias.cours.modele;

import jakarta.persistence.*;
import lombok.*;
import com.fasterxml.jackson.annotation.JsonIgnore;

@Entity
@Data
@RequiredArgsConstructor
@NoArgsConstructor
@AllArgsConstructor
public class Voiture {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private long id;

    @NonNull
    private String marque;

    @NonNull
    private String modele;

    @NonNull
    private String couleur;

    @NonNull
    private String immatricule;

    private int annee;
    private int prix;

    @ManyToOne
    @JoinColumn(name = "proprietaire")
    @JsonIgnore
    private Proprietaire proprietaire;

    public Voiture(String marque, String modele, String couleur, String immatricule, int annee, int prix, Proprietaire proprietaire) {
        this.marque = marque;
        this.modele = modele;
        this.couleur = couleur;
        this.immatricule = immatricule;
        this.annee = annee;
        this.prix = prix;
        this.proprietaire = proprietaire;
    }

    public Voiture(String marque, String modele, String couleur, String immatricule, int annee, int prix) {
    this.marque = marque;
    this.modele = modele;
    this.couleur = couleur;
    this.immatricule = immatricule;
    this.annee = annee;
    this.prix = prix;
}

}
