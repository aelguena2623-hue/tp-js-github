const notes = [12, 8, 15, 10, 7];

// 1. Calcul de la moyenne
let somme = notes.reduce((acc, curr) => acc + curr, 0);
let moyenne = somme / notes.length;

// 2. Meilleure note
let maxNote = Math.max(...notes);

// 3. Nombre de notes >= 10
let admisCount = notes.filter(n => n >= 10).length;

// Affichage du résumé
console.log("--- Résumé des Notes ---");
console.log(`Tableau : [${notes}]`);
console.log(`Moyenne : ${moyenne}`);
console.log(`Meilleure Note : ${maxNote}`);
console.log(`Nombre d'admis : ${admisCount}`);