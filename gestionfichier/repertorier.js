const fs = require("fs").promises;
const path = require("path");
const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

async function demanderNom(question) {
    return new Promise(resolve => {
        rl.question(question, reponse => resolve(reponse.trim()));
    });
}

async function gererRepertoire(nom = null) {
    try {
        // Si pas de nom fourni, demande à l'utilisateur
        const nomFinal = nom || await demanderNom("Entre le nom du répertoire : ");

        if (!nomFinal) {
            console.log("Nom de répertoire invalide");
            return false;
        }

        const chemin = path.join(__dirname, nomFinal);

        try {
            await fs.access(chemin);
            const contenu = await fs.readdir(chemin);

            if (contenu.length === 0) {
                await fs.rm(chemin, { recursive: true, force: true });
                await fs.mkdir(chemin);
                console.log("Répertoire vide recréé :", chemin);
                return true;
            } else {
                console.log("Répertoire existe et n'est pas vide :", chemin);
                return true;
            }
        } catch {
            await fs.mkdir(chemin, { recursive: true });
            console.log("Répertoire créé :", chemin);
            return true;
        }
    } catch (e) {
        console.error("Erreur :", e.message);
        return false;
    }
}

// FERMER readline lors de l'utilisation
function fermerInterface() {
    rl.close();
}

// EXPORT selon la formule générale
module.exports = { 
    gererRepertoire, 
    fermerInterface 
};
