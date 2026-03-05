<?php


// Constantes
define('ETAT_CRITIQUE', 90);
define('DEGAT_MAX', 100);
define('DEGATS_ATTAQUE', 10);


// Variables globales pour les acteurs
$heros_nom = "Héros";
$heros_degat = 0;


$monstre_nom = "Monstre";
$monstre_degat = 0;


function creerActeur(&$nom, &$degat, $nouveauNom, $dgt = 0) {
    $nom = $nouveauNom;
    $degat = max(0, min($dgt, DEGAT_MAX));
}


function estMort($degat) {
    return $degat >= DEGAT_MAX;
}


function estCritique($degat) {
    return $degat >= ETAT_CRITIQUE;
}


function attaquer($attaquant_nom, &$attaquant_degat, $cible_nom, &$cible_degat) {
    if ($attaquant_nom === $cible_nom || estMort($attaquant_degat) || estMort($cible_degat) || 
        estCritique($attaquant_degat) || estCritique($cible_degat)) {
        echo "Attaque impossible.\n";
        return false;
    }


    $cible_degat = min($cible_degat + DEGATS_ATTAQUE, DEGAT_MAX);
    echo "$attaquant_nom attaque $cible_nom (+".DEGATS_ATTAQUE." dégâts).\n";


    if (estMort($cible_degat)) echo "$cible_nom est mort.\n";
    elseif (estCritique($cible_degat)) echo "$cible_nom est en état critique ($cible_degat dégâts).\n";


    return true;
}


// Utilisation
creerActeur($heros_nom, $heros_degat, "Héros");
creerActeur($monstre_nom, $monstre_degat, "Monstre", 85);


echo "Combat: $heros_nom vs $monstre_nom\n";
attaquer($heros_nom, $heros_degat, $monstre_nom, $monstre_degat);


$heros_nom = "Guerrier";