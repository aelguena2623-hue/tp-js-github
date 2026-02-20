const notes = [12, 8, 15, 10, 7];
let somme = notes.reduce((acc, curr) => acc + curr, 0);
let moyenne = somme / notes.length;
let maxNote = Math.max(...notes);
let admisCount = notes.filter(n => n >= 10).length;

console.log("--- Résumé des Notes ---");
console.log(`Tableau : [${notes}]`);
console.log(`Moyenne : ${moyenne}`);
console.log(`Meilleure Note : ${maxNote}`);
console.log(`Nombre d'admis : ${admisCount}`);