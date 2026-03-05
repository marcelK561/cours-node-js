const UNITES = [
    { nom: "octet", valeur: 1 },
    { nom: "ko", valeur: 1024 },
    { nom: "mo", valeur: 1024 ** 2 },
    { nom: "go", valeur: 1024 ** 3 },
    { nom: "to", valeur: 1024 ** 4 }
];

function convertirAutomatiquement(octets) {
    if (!Number.isFinite(octets) || octets < 0) {
        throw new Error("Valeur invalide");
    }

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

console.log(convertirAutomatiquement(1234));

//pour pouvoir utiliser la fonction dans un autre fichier, on doit l'exporter
module.exports = convertirAutomatiquement;
