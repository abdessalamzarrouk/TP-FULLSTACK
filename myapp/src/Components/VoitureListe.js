import React, { Component } from 'react';
import { Card, Table, ButtonGroup, Button } from 'react-bootstrap';
import axios from 'axios';
import MyToast from './myToast'; // Importation du composant Toast

export default class VoitureListe extends Component {

  constructor(props) {
    super(props);
    this.state = {
      voitures: [],
      // Instruction 32: Ajout de l'état pour contrôler l'affichage du Toast
      show: false
    };
  }

  componentDidMount() {
    this.findAllVoitures();
  }

  // Fonction pour charger la liste des voitures
  findAllVoitures = () => {
    axios.get("http://localhost:8080/voitures")
      .then(response => response.data)
      .then((data) => {
        this.setState({ voitures: data });
      })
      .catch(error => console.log("Erreur lors de la récupération des voitures : " + error));
  }

  // Instruction 28 & 30 & 31 & 32: Fonction de suppression et gestion du Toast
  deleteVoiture = (voitureId) => {
    alert(voitureId);
    axios.delete("http://localhost:8080/voitures/" + voitureId)
      .then(response => {
        if (response.data != null) {
          // Instruction 32: Remplacement de alert() par l'affichage du Toast
          this.setState({ "show": true });
          setTimeout(() => this.setState({ "show": false }), 3000);

          // Instruction 31: Mise à jour de l'état pour rafraîchir la liste
          this.setState({
            voitures: this.state.voitures.filter(voiture => voiture.id !== voitureId)
          });
        } else {
            // Instruction 32: Copie du bloc else
             this.setState({ "show": false });
        }
      })
      .catch(error => console.log("Erreur lors de la suppression : " + error));
  };

  render() {
    return (
      <Card className={"border border-dark bg-dark text-white"}>
        
        {/* Instruction 33: Intégration du composant MyToast */}
        <div style={{ "display": this.state.show ? "block" : "none" }}>
          <MyToast children={{ show: this.state.show, message: "Voiture supprimée avec succès.", type:"danger" }} />
        </div>

        <Card.Header>Liste des Voitures</Card.Header>

        <Card.Body>
          <Table bordered hover striped variant="dark">
            <thead>
              <tr>
                <th>Marque</th>
                <th>Modele</th>
                <th>Couleur</th>
                <th>Immatricule</th>
                <th>Annee</th>
                <th>Prix</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {
                this.state.voitures.length === 0 ?

                  <tr align="center">
                    <td colSpan="7">
                      Voitures disponibles.
                    </td>
                  </tr>
                  :

                  this.state.voitures.map((voiture) => (
                    <tr key={voiture.id}>
                      <td>{voiture.marque}</td>
                      <td>{voiture.modele}</td>
                      <td>{voiture.couleur}</td>
                      <td>{voiture.immatricule}</td>
                      <td>{voiture.annee}</td>
                      <td>{voiture.prix}</td>
                      <td>
                        <ButtonGroup size="sm">
                          <Button variant="outline-primary">Edit</Button>
                          {/* Instruction 27: Ajout de l'événement onClick */}
                          <Button 
                              size="sm" 
                              variant="outline-danger" 
                              onClick={this.deleteVoiture.bind(this, voiture.id)}
                          > 
                            Remove 
                          </Button>
                        </ButtonGroup>
                      </td>
                    </tr>
                  ))
              }
            </tbody>
          </Table>
        </Card.Body>
      </Card>
    );
  }
}
