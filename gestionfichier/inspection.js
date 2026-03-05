const fs = require("fs").promises;
const path = require("path");

async function inspecterRepertoire(chemin) {
    const stat = await fs.stat(chemin);
    if (!stat.isDirectory()) {
        throw new Error("Chemin non valide");
    }

    const elements = await fs.readdir(chemin, { withFileTypes: true });
    const fichiers = [];
    const dossiers = [];

    for (const e of elements) {
        const pleinChemin = path.join(chemin, e.name);

        if (e.isFile()) {
            const info = await fs.stat(pleinChemin);
            fichiers.push({
                nom: e.name,
                taille: info.size
            });
        }

        if (e.isDirectory()) {
            const taille = await tailleDossier(pleinChemin);  // utilise la fonction interne
            dossiers.push({
                nom: e.name,
                taille: taille
            });
        }
    }

    return { fichiers, dossiers };
}

async function tailleDossier(dir) {
    const elements = await fs.readdir(dir, { withFileTypes: true });
    let total = 0;

    for (const e of elements) {
        const pleinChemin = path.join(dir, e.name);

        if (e.isFile()) {
            const info = await fs.stat(pleinChemin);
            total += info.size;
        }

        if (e.isDirectory()) {
            total += await tailleDossier(pleinChemin);
        }
    }

    return total;
}

// EXPORT CORRECT
module.exports = { 
    inspecterRepertoire, 
    tailleDossier 
};