// 1) Colle ici la configuration de ton projet Firebase
//    (Console Firebase > Paramètres du projet > Vos applications > Application Web > Config).
//    Ces valeurs ne sont pas secrètes : c'est normal qu'elles soient visibles sur GitHub.
//    La protection vient des règles Firestore (fichier firestore.rules).
export const firebaseConfig = {
  apiKey: "AIzaSyA0IVJFNemjieMVaU5Y-VAN8XsqwfugcZo",
  authDomain: "agenda-espace-8ebe6.firebaseapp.com",
  projectId: "agenda-espace-8ebe6",
  storageBucket: "agenda-espace-8ebe6.firebasestorage.app",
  messagingSenderId: "560262634",
  appId: "1:560262634:web:3f9f6393022fc4ab941693"
};

// 2) Les personnes et leur couleur.
//    Si tu ajoutes ou renommes quelqu'un, modifie aussi la liste dans firestore.rules.
export const PEOPLE = [
  { n: "Caroline", c: "#D9532B" },
  { n: "Georg",    c: "#2D63D6" },
  { n: "Florence", c: "#A8306F" },
  { n: "Farah",    c: "#0B7A6F" }
];

// 3) Les plages ouvertes : jour de la semaine (1 = lundi ... 5 = vendredi) : [heure début, heure fin]
export const OPEN = {
  2: [13, 19], // mardi
  3: [9, 13],  // mercredi
  4: [13, 19]  // jeudi
};
