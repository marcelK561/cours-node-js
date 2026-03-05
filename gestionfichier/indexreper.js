const { gererRepertoire, fermerInterface } = require('./repertoireManager');

async function main() {
    // Utilisation INTERACTIVE (demande nom)
    await gererRepertoire();
    
    // OU utilisation DIRECTE (nom fourni)
    // await gererRepertoire("monDossier");
    
    fermerInterface();
}

main();