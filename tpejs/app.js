const express = require('express');
const path = require('path');
const app = express();
const port = 3001;

//definition du moteur de recherche
app.set('view engine', 'ejs') // si mes vues sont dans le dossier "views" ces deux lignes ne seront pas necessaire
app.set('views', 'vue')

app.use(express.static(path.join(__dirname, 'vue')));

app.get('/', (req, res) => {
    const heureconnectee = new Date().toString();
    const notes =[
        {titre: "creation contenu", description: "creation du contenu de la page index.ejs"},
        {titre: "education", description: "creation du contenu de la page apropos.ejs"},
        {titre: "education1", description: "creation du contenu de la page apropos.ejs"}  
    ]
res.status(200).render('index', { heureconnectee, notes })
});
app.get('/index', (req, res) => {
res.status(200).render('index')
});
app.get('/apropos', (req, res) => {
    const matricule = [
        {titre: "education2", description: "creation du contenu de la page apropos.ejs"},
        {titre: "education3", description: "creation du contenu de la page apropos.ejs"}
    ]
res.status(200).render('apropos', {matricule})
});
app.use((req, res) => {
    const noms = 'oups vous avez entrer un url incorerect Veuillez vérifier l URL ou retourner à la page d accueil. '
res.status(404).render('erreur', {noms})
});
app.listen(port, () => {
console.log(`serveur actif port ${port}`);
});