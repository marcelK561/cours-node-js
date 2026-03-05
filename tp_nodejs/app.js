const express = require('express');
const app = express();
const port = 3001;

app.get('/', (req, res) => {
    res.sendFile('vue/accueil.html', { root: __dirname });
});

app.get('/a-propos', (req, res) => {
    res.sendFile('vue/apropos.html', { root: __dirname });
});

app.get('/erreur', (req, res) => {
    res.sendFile('vue/erreur.html', { root: __dirname });
});

app.listen(3001, () => {
    console.log(`en attente des requestes au port 3001`);
});