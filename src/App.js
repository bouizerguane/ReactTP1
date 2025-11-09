import logo from './logo.svg';
import './App.css';
import HelloWorld from "./HelloWorld";
import Greeting from "./Greeting";
import Profil from './Profil';
import Voiture from './Voiture';
import ListeCourses from './ListeCourses';


function App() {

    const utilisateur = { nom: 'mohamed', photo: '/user.png' };

    const voiture1 = { marque: 'Ford', modele: 'Fiesta', couleur: 'Rouge' }
    const voiture2 = { marque: 'Dacia', modele: 'duster', couleur: 'Noire' }
    const voiture3 = { marque: 'Renault', modele: 'Clio', couleur: 'Blanche' }

    const coursesAlimentaires = ['Lait', 'Oeufs', 'Pain', 'Fruits', 'Legumes'];
    const coursesBureau = ['Stylos', 'Cahiers', 'Agendas', 'Post-its'];
    const projetsMaison = ['Peinture', 'Ampoules', 'Plantes', 'Rideaux'];

    return (
        <div>
            <HelloWorld />
            <Greeting prenom="mohamed" />
            <Profil utilisateur={utilisateur} taille={150} />

            <h2>Mes voitures</h2>
            <Voiture marque={voiture1.marque} modele={voiture1.modele} couleur={voiture1.couleur} />
            <Voiture marque={voiture2.marque} modele={voiture2.modele} couleur={voiture2.couleur} />
            <Voiture marque={voiture3.marque} modele={voiture3.modele} couleur={voiture3.couleur} />

            <h2>Mes Listes de Courses</h2>
            <ListeCourses
                elements={coursesAlimentaires}
                titre="Courses Alimentaires"
            />
            <ListeCourses
                elements={coursesBureau}
                titre="Fournitures de Bureau"
            />
            <ListeCourses
                elements={projetsMaison}
                titre="Projets Maison"
            />

        </div>
    );
}


export default App;
