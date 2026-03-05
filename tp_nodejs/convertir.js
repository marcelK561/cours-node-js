const readline = require("readline");

const UNITES = [
    { nom: "octet", valeur: 1 },
    { nom: "ko", valeur: 1024 },
    { nom: "mo", valeur: 1024 ** 2 },
    { nom: "go", valeur: 1024 ** 3 },
    { nom: "to", valeur: 1024 ** 4 }
];

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

async function saisir(question) {
    return new Promise(resolve => {
        rl.question(question, rep => resolve(rep.trim()));
    });
}

async function lireOctets() {
    const saisie = await saisir("Entre la valeur en octets : ");
    const nombre = Number(saisie);

    if (!Number.isFinite(nombre) || nombre < 0) {
        throw new Error("Nombre invalide");
    }

    return nombre;
}

async function convertirAuto(octets) {
    let uniteChoisie = UNITES[0];

    for (const u of UNITES) {
        if (octets >= u.valeur) {
            uniteChoisie = u;
        }
    }

    const valeur = octets / uniteChoisie.valeur;

    return {
        valeur: Number(valeur.toFixed(2)),
        unite: uniteChoisie.nom
    };
}

async function afficherResultat(octets, conversion) {
    console.log(
        octets,
        "octets =",
        conversion.valeur,
        conversion.unite.toUpperCase()
    );
}

async function programme() {
    try {
        const octets = await lireOctets();
        const conversion = await convertirAuto(octets);
        await afficherResultat(octets, conversion);
    } catch (e) {
        console.error("Erreur :", e.message);
    } finally {
        rl.close();
    }
}

programme();
