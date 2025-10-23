import React, { Component } from 'react';
import { Card, Form, Row, Col, Button, ButtonGroup } from 'react-bootstrap';
import axios from 'axios'; 
import MyToast from './myToast';
// Suppression de l'importation des composants Font Awesome et des icônes
// import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
// import { faSave, faPlusSquare, faRedo } from '@fortawesome/free-solid-svg-icons';

export default class Voiture extends Component {
    
    initialState = {
        marque: '',
        modele: '',
        couleur: '',
        immatricule: '',
        prix: '',
        annee: '',
        show: false,
        type: '', // Ajout de 'type' dans l'état initial
        message: '' // Ajout de 'message' dans l'état initial
    };

    constructor(props) {
        super(props);
        this.state = this.initialState;
        
        this.voitureChange = this.voitureChange.bind(this);
        this.submitVoiture = this.submitVoiture.bind(this);
    }

    voitureChange = event => {
        this.setState({
            [event.target.name]: event.target.value
        });
    };

    resetVoiture = () => this.setState(() => this.initialState);

   
    submitVoiture = event => {
        event.preventDefault();
        
        const voiture = {
            marque: this.state.marque,
            modele: this.state.modele,
            couleur: this.state.couleur,
            immatricule: this.state.immatricule,
            annee: this.state.annee,
            prix: this.state.prix
        };
        
        axios.post("http://localhost:8080/voitures", voiture)
            .then(response => {
                if(response.data != null) {
                    this.setState(this.initialState); 
                    
                    // CORRECTION : Définir le type sur "success" et le message
                    this.setState({
                        "show": true,
                        "type": "success",
                        "message": "Voiture enregistrée avec succès."
                    });
                    setTimeout(() => this.setState({"show":false}), 3000);
                } else {
                     this.setState({"show":false}); 
                }
            })
            .catch(error => {
                console.error("Erreur d'enregistrement :", error);
                // Gérer les erreurs de soumission avec le type "danger"
                 this.setState({
                    "show": true,
                    "type": "danger",
                    "message": "Erreur lors de l'enregistrement de la voiture."
                });
                setTimeout(() => this.setState({"show":false}), 3000);
            });
    };

    render() {
        // Décomposition pour inclure 'show', 'type' et 'message'
        const { marque, modele, couleur, immatricule, annee, prix, show, type, message } = this.state;
        
        return ( 
            <div>
                {/* Utiliser les états 'show', 'type' et 'message' */}
                <div style={{"display":show ? "block" : "none"}}>
                    <MyToast children = {{show:show, message:message, type:type}}/>
                </div>
            
                <Card className={"border border-dark bg-dark text-white"}> 
                    <Card.Header>
                        {/* Remplacement de l'icône par du texte */}
                        Ajouter une Voiture
                    </Card.Header>

                    <Form onReset={this.resetVoiture} onSubmit={this.submitVoiture} id="VoitureFormId">
                        <Card.Body>
                            <Row> 
                                <Form.Group as={Col} controlId="formGridMarque"> 
                                    <Form.Label> Marque </Form.Label>
                                    <Form.Control 
                                        required name="marque" type="text" placeholder="Entrez Marque Voiture"
                                        value={marque} autoComplete="off" onChange={this.voitureChange} 
                                        className={"bg-dark text-white"} 
                                    /> 
                                </Form.Group>
                                
                                <Form.Group as={Col} controlId="formGridModele"> 
                                    <Form.Label> Modele </Form.Label>
                                    <Form.Control 
                                        required name="modele" type="text" placeholder="Entrez Modele Voiture"
                                        value={modele} autoComplete="off" onChange={this.voitureChange}
                                        className={"bg-dark text-white"}
                                    />
                                </Form.Group>
                            </Row>
                            
                            <Row>
                                <Form.Group as={Col} controlId="formGridCouleur"> 
                                    <Form.Label> Couleur </Form.Label>
                                    <Form.Control 
                                        required name="couleur" type="text" placeholder="Entrez Couleur Voiture"
                                        value={couleur} autoComplete="off" onChange={this.voitureChange}
                                        className={"bg-dark text-white"}
                                    />
                                </Form.Group>
                                
                                <Form.Group as={Col} controlId="formGridImmatricule"> 
                                    <Form.Label> Immatricule </Form.Label>
                                    <Form.Control 
                                        required name="immatricule" type="text" placeholder="Entrez Immatricule Voiture"
                                        value={immatricule} autoComplete="off" onChange={this.voitureChange}
                                        className={"bg-dark text-white"}
                                    />
                                </Form.Group>
                            </Row>
                            
                            <Row>
                                <Form.Group as={Col} controlId="formGridAnnee"> 
                                    <Form.Label> Année </Form.Label>
                                    <Form.Control 
                                        required name="annee" type="text" placeholder="Entrez Année Voiture"
                                        value={annee} autoComplete="off" onChange={this.voitureChange}
                                        className={"bg-dark text-white"}
                                    />
                                </Form.Group>
                                
                                <Form.Group as={Col} controlId="formGridPrix"> 
                                    <Form.Label> Prix </Form.Label>
                                    <Form.Control 
                                        required name="prix" type="text" placeholder="Entrez Prix Voiture"
                                        value={prix} autoComplete="off" onChange={this.voitureChange}
                                        className={"bg-dark text-white"}
                                    />
                                </Form.Group>
                            </Row>
                            
                        </Card.Body> 
                        
                        <Card.Footer style={{"textAlign":"right"}}>
                            <ButtonGroup>
                                <Button size="sm" variant="success" type="submit"> 
                                    {/* Remplacement de l'icône par du texte */}
                                    Submit
                                </Button>
                                <Button size="sm" variant="info" type="reset"> 
                                    {/* Remplacement de l'icône par du texte */}
                                    Reset
                                </Button>
                            </ButtonGroup>
                        </Card.Footer>
                    </Form>
                </Card>
            </div>
        ); 
    }
}
