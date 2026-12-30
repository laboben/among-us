# 🚀 Among Us IRL — Multijoueur temps réel

Une web-app mobile pour jouer à **Among Us en vrai**, avec ses amis, dans une maison ou un jardin.
Chaque joueur utilise son téléphone : rôle secret, missions à scanner, éliminations, sabotages, réunions et votes, le tout synchronisé en temps réel.

- 100 % web : un simple fichier `index.html`, aucune installation côté joueurs
- Installable sur l'écran d'accueil (PWA)
- Interface en français, pensée pour le mobile
- Backend : Firebase (Authentication anonyme + Firestore)

---

## 🎮 Comment ça se joue

1. **Le MJ (maître du jeu)** crée une salle et partage le code, le QR ou le lien d'invitation.
2. **Les joueurs** rejoignent avec un pseudo et une couleur (3 joueurs minimum).
3. Le MJ règle la partie et la lance. Chacun maintient son doigt sur la **carte secrète** pour découvrir son rôle.
4. **Les Équipiers** accomplissent leurs missions IRL (scan de QR codes, mini-jeux sur le téléphone).
5. **Les Imposteurs** éliminent discrètement et sabotent.
6. Un corps est trouvé, ou quelqu'un se méfie ? **Réunion** : on discute, on vote, le plus voté est éjecté.

**Victoire des Équipiers :** toutes les missions faites, ou tous les Imposteurs éjectés.
**Victoire des Imposteurs :** autant d'Imposteurs que d'Équipiers vivants, ou sabotage non réparé à temps.

## ✨ Fonctionnalités

| | |
|---|---|
| **Salle** | Code, QR code d'invitation, lien, reprise de session après rechargement |
| **Rôles** | Équipier, Imposteur, et en option 🛠️ Ingénieur, 🔎 Détective, 🛡️ Ange gardien |
| **Missions** | QR codes imprimables, saisie manuelle, NFC, zones (`@Salon`), 24 mini-jeux plein écran déclenchés par le scan du QR/NFC de la mission (menu déroulant `#code` dans le lobby) |
| **Élimination** | Cooldown, bouclier de l'Ange gardien, liste de cibles sans les alliés |
| **Sabotage** | Compte à rebours, réparation par 2 joueurs ou par 2 **panneaux QR A et B** |
| **Réunions** | Signaler un corps, réunions d'urgence limitées, phase de discussion avant vote, chat, votes anonymes ou publics |
| **Fin de partie** | Révélation des rôles, statistiques (missions, éliminations, ordre, réunions) |
| **Langues** | Français et anglais (bouton 🌐 dans l'en-tête, détection automatique) |
| **Historique** | Bouton 📊 : parties jouées, taux de victoire par rôle, missions, éliminations |
| **Sons** | Sons et vibrations pour les éliminations, sabotages, réunions, votes, victoire (bouton 📳 pour les vibrations) |
| **Caméras** | Mission `#camera` : affiche qui a scanné quoi dans les 3 dernières minutes (avec 30 s de délai) |
| **Continuité** | Si le MJ se déconnecte, un autre joueur reprend automatiquement le rôle |
| **Préréglages** | Rapide 15 min, Soirée, Enfants : remplissent tous les réglages en un clic |
| **MJ arbitre** | Option : le MJ ne joue pas, il suit la partie sur un tableau de bord privé (rôles, progression) |
| **Écran central** | Lien `?tv=CODE` à ouvrir sur une tablette/TV : progression, alertes, réunions, sons, sans info secrète |
| **Sabotages** | Panne électrique (2 panneaux QR), lumières coupées, communications coupées, portes verrouillées |
| **NFC** | Écriture des badges directement depuis l'app (Android/Chrome) |
| **Classement** | Code de groupe : classement des victoires entre amis, sur plusieurs soirées (bouton 🏆) |
| **Récap** | Image de fin de partie à partager (bouton 📸) |
| **Pause** | Le MJ gèle tous les chronos (menu ⋯ ou bouton de l'écran de pause) ; la reprise décale les minuteurs |
| **Difficulté** | Facile / Normale / Difficile pour tous les mini-jeux |
| **Fantômes actifs** | Les éliminés peuvent hanter un joueur ou faire une mission de fantôme (+ progression, plafonnée à 20 %) |
| **Manches** | Série de 1, 3 ou 5 manches avec scores cumulés et vainqueur de la série |
| **Voix** | L'écran central annonce réunions, sabotages, éjections et victoire à voix haute |
| **Thèmes** | Espace, Manoir hanté, Château (fonds et teintes, réglés par le MJ pour tous) |
| **Succès** | 11 badges débloqués selon ton historique (bouton 📊) |
| **Salle** | Verrouillage de la salle et nombre maximal de joueurs |
| **Réseau** | Bandeau « connexion perdue » et alerte « nouvelle version disponible » (fichier `version.json`) |
| **Profil** | Pseudo, avatar et couleur favorite mémorisés sur l'appareil (menu ⋯ → 👤) |
| **Scénarios** | Le MJ enregistre/charge des ensembles réglages + missions + plan sous un nom (« Maison de campagne »…) |
| **Plan** | Plan de la maison dessiné par le MJ, affiché sur l'écran central avec les zones verrouillées en rouge (désactivable) |
| **Test du téléphone** | Vérifie mouvement, caméra, NFC, connexion, son, vibration ; le MJ voit les problèmes dans le lobby |
| **Contraste élevé** | Fond noir, textes renforcés, gros boutons, pour jouer en plein soleil (menu ⋯ → 🔆) |
| **Tournoi** | Classement par points, général et par soirée, avec plusieurs groupes mémorisés |
| **MJ sur ordinateur** | Raccourcis clavier (P pause, V clôturer le vote, T écran central, C copier le lien, F plein écran, ? aide), tableau de bord arbitre en deux colonnes, bouton Lancer toujours visible, alerte si l'onglet passe en arrière-plan ; sans effet sur téléphone |
| **Appel des joueurs** | Avant le débat, chacun confirme « Je suis là » ; le chrono du débat et du vote démarre quand tout le monde est présent (ou après le délai réglé) |
| **Missions prêtes** | Listes Enfants, Rapide et Soirée + bibliothèque de ~50 missions et mini-jeux, proposées aussi avec chaque préréglage |
| **Plan** | Suppression d'une zone (✕) directement dans l'éditeur |
| **Chronologie** | Frise de fin de partie : réunions, sabotages, éliminations, événements, avec l'heure de chaque moment |
| **Événements surprise** | Option : double points (90 s), statue (15 s), zone interdite (60 s), chasse ouverte (60 s), à intervalle réglable |
| **Équilibrage** | Conseils selon le nombre de joueurs, les missions, les zones et l'historique du groupe, avec bouton « Appliquer » |
| **Plan enrichi** | Panneaux A et B et missions placés sur le plan ; l'écran central affiche missions et ✓ par zone |
| **Journal du MJ** | Fil en direct (scans, éliminations, réunions, sabotages, événements) dans le tableau de bord du MJ arbitre |
| **Tutoriel** | Parcours guidé de 5 étapes, proposé aux nouveaux joueurs (désactivable par le MJ) |
| **Test** | Bouton 🎮 de l'en-tête (réservé au MJ) : essaie les 24 mini-jeux sans validation |
| **Confort** | Mode spectateur, mode daltonien, page de règles, écran maintenu allumé, vibrations |

## ⚙️ Réglages du MJ (dans le lobby)

- Nombre d'Imposteurs, missions par joueur, durée de réunion, cooldown des réunions
- Réunions d'urgence par joueur, durée de discussion avant le vote, votes anonymes ou publics
- Chat de réunion activé ou non
- Rôles spéciaux (Ingénieur, Détective, Ange gardien)
- Réparation du sabotage par panneaux QR (A et B), **délai max entre les deux scans**, **durée du sabotage**
- Catalogue de missions : ajoute des missions avec la syntaxe `Titre @Zone` (ex. `10 pompes @Salon`) ou choisis un mini-jeu dans le menu déroulant (ex. `Câbles #cables`)
- Bouton **🖨️ Planche de QR codes** : imprime les missions et les deux panneaux du sabotage

---

## 🛠️ Installation

### 1. Créer le projet Firebase

1. Sur [console.firebase.google.com](https://console.firebase.google.com), crée un projet et ajoute une **application Web** (`</>`). Tu obtiens un objet `firebaseConfig`.
2. **Authentication** → *Méthode de connexion* → active **Anonyme**.
3. **Firestore Database** → *Créer une base de données* (région européenne, mode production).
4. Onglet **Règles** : colle le contenu de [`firestore.rules`](../firestore.rules) puis publie.
5. **Authentication** → *Paramètres* → *Domaines autorisés* : ajoute `TON-PSEUDO.github.io`.

### 2. Brancher ta config

Dans `index.html`, remplace l'objet `firebaseConfig` par le tien :

```js
const firebaseConfig = typeof __firebase_config !== 'undefined' ? JSON.parse(__firebase_config) : {
    apiKey: "...",
    authDomain: "...",
    projectId: "...",
    storageBucket: "...",
    messagingSenderId: "...",
    appId: "..."
};
```

> La clé `apiKey` d'une app web n'est pas secrète : la sécurité repose sur les **règles Firestore** et les **domaines autorisés**. Ne saute pas l'étape des règles.

### 3. Publier sur GitHub Pages

1. Dépose le dossier `among-us/` dans ton dépôt (voir la structure ci-dessous).
2. **Settings → Pages** → *Deploy from a branch* → branche `main`, dossier `/ (root)`.
3. L'app est disponible à `https://TON-PSEUDO.github.io/TON-DEPOT/among-us/`.

Le HTTPS fourni par GitHub Pages est nécessaire pour la caméra (scan de QR) et l'installation en PWA.

### Structure

```
among-us/
├── index.html              # l'application complète (HTML + CSS compilé + JS)
├── manifest.webmanifest    # installation sur l'écran d'accueil
├── sw.js                   # service worker (cache des bibliothèques)
├── version.json            # numéro de version (alerte de mise à jour)
├── icon-192.png
├── icon-512.png
└── README.md
firestore.rules             # règles de sécurité Firestore
```

---

## 🧪 Avant la première vraie partie

Fais un test à **3 téléphones** : création de salle, rejoindre par QR, lancement, un scan de mission, un kill, un signalement de corps, un vote, un sabotage réparé avec les deux panneaux.
En cas de message « permission denied » dans la console du navigateur, vérifie que les règles publiées sont bien celles de `firestore.rules`.

## ⚠️ Limites connues

- Le MJ est aussi joueur et lit tous les secrets (il connaît les rôles) : c'est un arbitre, pas un joueur « à l'aveugle ».
- Le MJ doit rester connecté : son téléphone constate la fin des sabotages et résout certaines actions (enquête du Détective). S'il disparaît plus d'une minute, un autre joueur connecté reprend le rôle de MJ automatiquement.
- La traduction anglaise couvre l'interface et les messages ; les noms de missions, pseudos et questions saisis par le MJ ne sont pas traduits.
- Ce n'est pas un jeu anti-triche : un joueur motivé qui ouvre les outils de développement peut contourner les mini-jeux ou le compteur de réunions d'urgence.
- Le cooldown de kill (30 s) et celui du sabotage (45 s) sont des constantes en haut du code JavaScript (`KILL_CD`, `SAB_CD`).

## 🔄 Mettre à jour l'app

Remplace `index.html` **et `version.json`** sur GitHub (la version écrite dans `version.json` doit correspondre à `APP_VERSION` en haut du JavaScript : c'est ce qui déclenche l'alerte « nouvelle version disponible » chez les joueurs). Si l'ancienne version reste affichée, recharge sans cache ou vide les données du site (service worker).

## 📜 Licence

Projet personnel pour jouer entre amis. *Among Us* est une marque de Innersloth ; ce projet n'est ni affilié ni approuvé par Innersloth.
