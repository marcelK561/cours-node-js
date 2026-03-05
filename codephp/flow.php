<?php

function calculerCycle($dateFinRegles, $cycle = 28) {
    // Validation date
    $date = DateTime::createFromFormat('d/m/Y', $dateFinRegles);
    if (!$date || $date->format('d/m/Y') !== $dateFinRegles || $date->format('Y') < 2020) {
        return false;
    }
    
    $luteale = 14;
    
    // Ovulation = Fin règles + (cycle - 14)
    $ovulation = clone $date;
    $ovulation->add(new DateInterval("P".($cycle - $luteale)."D"));
    
    // Période féconde : ovulation ± 2/3 jours
    $fertileDebut = clone $ovulation;
    $fertileDebut->sub(new DateInterval('P2D'));
    
    $fertileFin = clone $ovulation;
    $fertileFin->add(new DateInterval('P3D'));
    
    // Prochaines règles
    $prochainesRegles = clone $date;
    $prochainesRegles->add(new DateInterval("P{$cycle}D"));
    
    return [
        'ovulation' => $ovulation->format('d/m/Y'),
        'fertile_debut' => $fertileDebut->format('d/m/Y'),
        'fertile_fin' => $fertileFin->format('d/m/Y'),
        'prochaines_regles' => $prochainesRegles->format('d/m/Y')
    ];
}

// Utilisation
$resultat = calculerCycle('31/01/2026');

if ($resultat) {
    echo "Ovulation : " . $resultat['ovulation'] . "\n";
    echo "Période féconde : " . $resultat['fertile_debut'] . " → " . $resultat['fertile_fin'] . "\n";
    echo "Prochaines règles : " . $resultat['prochaines_regles'] . "\n";
} else {
    echo "Date invalide !\n";
}
