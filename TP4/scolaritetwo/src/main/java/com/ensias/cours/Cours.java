package com.ensias.cours;
import jakarta.persistence.Entity;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Id;
import com.ensias.modules.Module;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
@Entity //pour dire à Jpa que Cours est une classe Entité qui va être mappée à la table Cours
@Data
@NoArgsConstructor
@AllArgsConstructor 
public class Cours {
@Id //pour dire à Jpa que id est la clé primaire de l’entité Cours, on la place juste avant id
private int id;
private String nom;
private String description;
@ManyToOne //pour dire à Jpa que c’est une relation Un à Plusieurs, on place cette notation juste avant
//l’attribut module qui est instance de l’entité Module
private Module module;

public Cours(int id, String nom, String description, int moduleId) {
this.id = id;
this.nom = nom;
this.description = description;
this.module = new Module(moduleId,"","");
}
}