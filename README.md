# Agenda partagé : réservation de l'espace de travail

Une page web à ouvrir par simple lien (aucun compte demandé). Les plages ouvertes sont le mardi de 13h à 19h, le mercredi de 9h à 13h et le jeudi de 13h à 19h, par tranches d'une heure et avec une personne par heure. Caroline, Georg, Florence et Farah ont chacun leur couleur.

- **Hébergement de la page** : GitHub Pages (gratuit)
- **Stockage partagé des réservations** : Firebase Firestore, offre gratuite Spark

GitHub Pages ne fait qu'afficher des fichiers. Sans Firebase, chaque personne ne verrait que ses propres clics.

## Mise en place (environ 15 minutes)

### 1. Créer la base Firebase
1. Va sur https://console.firebase.google.com et clique sur **Créer un projet**. Google Analytics n'est pas nécessaire.
2. Dans le menu **Build > Firestore Database**, clique sur **Créer une base de données**. Choisis la région **europe-west1 (Belgique)** et démarre en **mode production**.
3. Dans l'onglet **Règles**, remplace tout le contenu par celui du fichier `firestore.rules`, puis clique sur **Publier**.
4. Va dans **Paramètres du projet** (roue dentée), puis **Vos applications**, et clique sur l'icône **Web `</>`**. Donne un nom à l'application sans activer Hosting, puis copie l'objet `firebaseConfig`.
5. Colle ces valeurs dans `config.js`, à la place des `REMPLACER...`.

### 2. Mettre en ligne sur GitHub Pages
1. Crée un dépôt, par exemple `agenda-espace`, et dépose-y les fichiers `index.html`, `config.js`, `firestore.rules` et `README.md`.
2. Va dans **Settings > Pages**, choisis **Source : Deploy from a branch**, puis **Branch : main / (root)**, et enregistre.
3. Après une minute environ, la page est en ligne à l'adresse `https://<ton-pseudo>.github.io/agenda-espace/`. C'est le lien à partager.

### 3. Conseillé : restreindre la clé à ton site
Dans Google Cloud Console, ouvre **APIs et services > Identifiants** et sélectionne la clé « Browser key » créée par Firebase. Dans **Restrictions d'application**, choisis **Sites web** et ajoute `https://<ton-pseudo>.github.io/*`. D'autres sites ne pourront plus utiliser ta base avec cette clé.

## Modifier les personnes ou les horaires
Tout se règle dans `config.js` (prénoms, couleurs, jours et heures). Si tu changes un prénom, mets aussi à jour la liste dans `firestore.rules` et republie les règles dans Firebase.

## Limites à connaître
- **Pas d'identification.** On choisit son prénom en un clic, donc n'importe qui ayant le lien peut réserver ou annuler au nom de quelqu'un. C'est voulu : aucun compte n'est demandé. Le lien doit rester entre vous.
- **Pas de rappels ni de synchronisation** avec Google Agenda ou Outlook.
- **Quotas gratuits** : 50 000 lectures et 20 000 écritures par jour. Pour trois personnes, c'est largement suffisant.
