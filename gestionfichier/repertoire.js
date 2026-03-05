const fs = require("fs").promises;
const path = require("path");
const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function demanderNom(question) {
    return new Promise(resolve => {
        rl.question(question, reponse => resolve(reponse.trim()));
    });
}

async function main() {
    try {
        const nom = await demanderNom("Entre le nom du répertoire : ");

        if (!nom) {
            console.log("Nom de répertoire invalide");
            return;
        }

        const chemin = path.join(__dirname, nom);

        try {
            await fs.access(chemin);

            const contenu = await fs.readdir(chemin);

            if (contenu.length === 0) {
                await fs.rm(chemin, { recursive: true, force: true });
                await fs.mkdir(chemin);
                console.log("Répertoire vide recréé :", chemin);
            } else {
                console.log("Répertoire existe et n'est pas vide :", chemin);
            }

        } catch {
            await fs.mkdir(chemin, { recursive: true });
            console.log("Répertoire créé :", chemin);
        }

    } catch (e) {
        console.error("Erreur :", e.message);
    } finally {
        rl.close();
    }
}

main();