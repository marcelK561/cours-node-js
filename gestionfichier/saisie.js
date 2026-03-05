const noms = []; // tableau pour stocker les noms

function afficherNoms() {
    const liste = document.getElementById("listeNoms");
    liste.innerHTML = "";
    noms.forEach(nom => {
        const li = document.createElement("li");
        li.textContent = nom;
        liste.appendChild(li);
    });
}

document.getElementById("btn").addEventListener("click", () => {
    const input = document.getElementById("nom");
    const valeur = input.value.trim();

    if (valeur === "") {
        const msg = document.getElementById("message");
        msg.textContent = noms.length > 0 ? "Voici les noms saisis :" : "Aucun nom saisi.";
        afficherNoms();
        console.log("Noms saisis :", noms);
        return;
    }

    noms.push(valeur);
    console.log("Nom ajouté :", valeur);
    input.value = "";
    input.focus();
});
