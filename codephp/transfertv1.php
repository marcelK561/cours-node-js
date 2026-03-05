<?php

function dabBanque($motDePasseCorrect, $plafondJournalier, $soldeCompte) {
    $authOK = false;
    
    // Vérification mot de passe 
    while ($authOK === false) {
        $motDePasseEntre = readline("Entrez votre mot de passe : ");
        $motDePasseEntre = trim($motDePasseEntre);
        
        if ($motDePasseEntre === $motDePasseCorrect) {
            $authOK = true;
            echo "Mot de passe correct.\n";
        } else {
            echo "Mot de passe incorrect.\n";
        }
    }
    
    // Saisie montant
    $montant = readline("Entrez le montant à retirer : ");
    
    // VÉRIFICATION
    if (trim($montant) === '' || !is_numeric(trim($montant)) || trim($montant) <= 0 || trim($montant) > $plafondJournalier) {
        echo "Montant invalide ou supérieur au plafond ($plafondJournalier). Opération annulée.\n";
        return ['success' => false, 'solde' => $soldeCompte];
    }
    
    // Vérifier solde 
    if (trim($montant) > $soldeCompte) {
        echo "Solde insuffisant.\n";
        return ['success' => false, 'solde' => $soldeCompte];
    }
    
    // Retrait
    $nouveauSolde = $soldeCompte - trim($montant);
    echo "Retrait effectué ! Nouveau solde : $nouveauSolde\n";
    
    return ['success' => true, 'solde' => $nouveauSolde];
}

// Utilisation
$motDePasseCorrect = '1234';
$plafondJournalier = 50000;
$soldeCompte = 200000;

$resultat = dabBanque($motDePasseCorrect, $plafondJournalier, $soldeCompte);
echo "Résultat : " . ($resultat['success'] ? 'OK' : 'ÉCHEC') . "\n";