class Acteur:
    ETAT_CRITIQUE = 90
    DEGAT_MAX = 100
    DEGATS_ATTAQUE = 10

    def __init__(self, nom, degat=0):
        self._nom = nom
        self._degat = degat

    # ---------- PROPRIÉTÉS ----------
    @property
    def nom(self):
        return self._nom

    @property
    def degat(self):
        return self._degat
    
    @nom.setter
    def nom(self, valeur):
        self._nom = valeur

    @degat.setter
    def degat(self, valeur):
        # borné entre 0 et DEGAT_MAX
        self._degat = max(0, min(valeur, self.DEGAT_MAX))

    # ---------- ÉTATS ----------
    def est_mort(self):
        return self._degat >= self.DEGAT_MAX

    def est_critique(self):
        return self._degat >= self.ETAT_CRITIQUE

    # ---------- ACTION ----------
    def attaquer(self, autre):
        # Interdiction de s'attaquer soi-même
        if self is autre or self.est_mort() or autre.est_mort() or self.est_critique() or autre.est_critique() :
            print("Attaque impossible.")
            return False