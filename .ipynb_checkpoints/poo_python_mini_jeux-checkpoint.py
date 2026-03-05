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
        # else:
        #     print("Attaque possible.")
        
        # autre.degat += self.DEGATS_ATTAQUE
        # print(f"{self.nom} attaque {autre.nom}, dégâts = {self.DEGATS_ATTAQUE}, "
        #       f"dégâts totaux de {autre.nom} = {autre.degat}")

  



# class Acteur:
#     ETAT_CRITIQUE = 90
#     DEGAT_MAX = 100
#     DEGATS_ATTAQUE = 10

#     def __init__(self, nom, degat=0):
#         self._nom = nom
#         self._degat = degat

#     # ---------- PROPRIÉTÉS ----------
#     @property
#     def nom(self):
#         return self._nom

#     @property
#     def degat(self):
#         return self._degat

#     @degat.setter
#     def degat(self, valeur):
#         self._degat = max(0, min(valeur, self.DEGAT_MAX))

#     # ---------- ÉTATS ----------
#     def est_mort(self):
#         return self._degat >= self.DEGAT_MAX

#     def est_critique(self):
#         return self._degat >= self.ETAT_CRITIQUE
    
#       # ---------- ACTION ----------
#       def attaquer(self, autre):

#     if self.est_critique():
#         print(f"{self.nom} est critique")
        
#         if autre.est_critique():
#             print(f"{autre.nom} est aussi critique")
#         else:
#             print(f"{autre.nom} n'est pas critique")

#         return False

#     if self.est_critique() or autre.est_critique():
#         print("Un des deux est critique")
#         return False

#     autre.degat += self.DEGATS_ATTAQUE
#     print(f"{self.nom} attaque {autre.nom}")

    # def attaquer(self, autre):
    #     if self.est_critique | autre.est_critique is True:
    #         print(f" {autre.nom} est déjà en état critique.")

    #     # if not self.peut_attaquer(autre):
    #     #     return False

    #     autre.degat += self.DEGATS_ATTAQUE
    #     print(f" {self.nom} attaque {autre.nom} (+{self.DEGATS_ATTAQUE} dégâts)")

    #     if autre.est_mort():
    #         print(f" {autre.nom} est mort.")
    #     elif autre.est_critique():
    #         print(f" {autre.nom} est en état critique ({autre.degat} dégâts).")

    #     return True

    # ---------- VALIDATION ----------
    # def peut_attaquer(self, autre):
    #     if self is autre:
    #         print(" Impossible de s'attaquer soi-même.")
    #         return False

    #     if self.est_critique():
    #         print(f" {self.nom} est en état critique et ne peut plus attaquer.")
    #         return False

    #     if autre.est_mort():
    #         print(f" {autre.nom} est déjà mort.")
    #         return False

    #     if autre.est_critique():
    #         print(f" {autre.nom} est déjà en état critique.")
    #         return False

    #     return True



# class Acteur:
#     def __init__(self, nom, degat=0):
#         self.__nom = nom
#         self.__degat = degat

#     # ---------- GETTERS ----------
#     def get_nom(self):
#         return self.__nom

#     def get_degat(self):
#         return self.__degat

#     # ---------- SETTERS ----------
#     def set_degat(self, valeur):
#         if valeur < 0:
#             self.__degat = 0
#         elif valeur > 100:
#             self.__degat = 100
#         else:
#             self.__degat = valeur

#     # ---------- ETATS ----------
#     def est_mort(self):
#         return self.__degat >= 100

#     def est_critique(self):
#         return self.__degat >= 90

#     # ---------- ACTION ----------
#     def attaquer(self, autre):
#         # On ne s'attaque pas soi-même
#         if self is autre:
#             print(" Impossible de s'attaquer soi-même.")
#             return

#         # L'attaquant est en état critique
#         if self.est_critique():
#             print(f" {self.__nom} est en état critique et ne peut plus attaquer.")
#             return

#         # La cible est déjà trop affaiblie
#         if autre.get_degat() >= 90:
#             print(f" {autre.get_nom()} est déjà en état critique.")
#             return
        
#         if autre.get_degat() >= 100:
#             print(f" {autre.get_nom()} est mort.")
#             return

#         # Attaque
#         degats_infliges = 10
#         autre.set_degat(autre.get_degat() + degats_infliges)

#         print(f" {self.__nom} attaque {autre.get_nom()} (+{degats_infliges} dégâts à la personne qui est attaquer.)")

#         # Vérifications après attaque
#         if autre.est_mort():
#             print(f" {autre.get_nom()} est mort.")
#         elif autre.est_critique():
#             print(f" {autre.get_nom()} est en état critique ({autre.get_degat()} dégâts).")