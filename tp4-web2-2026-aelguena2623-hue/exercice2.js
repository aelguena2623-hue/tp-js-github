
let etudiants = [
    { nom: 'Amina',   notes: [14, 16, 12, 18] },
    { nom: 'Youssef', notes: [8,  9,  7,  10] },
    { nom: 'Sara',    notes: [17, 19, 15, 20] },
    { nom: 'Karim',   notes: [11, 10, 13, 12] },
    { nom: 'Nadia',   notes: [6,  5,  8,   7] },
];

/**
 * @param {number[]} notes 
 * @returns {number}
 */
function calculerMoyenne(notes) {
    let somme = notes.reduce((acc, n) => acc + n, 0);
    return somme / notes.length;
}

/**
 * @param {number} moyenne 
 * @returns {string}
 */
function obtenirMention(moyenne) {
    if (moyenne >= 0 && moyenne < 10) return "Insuffisant";
    if (moyenne >= 10 && moyenne < 13) return "Passable";
    if (moyenne >= 13 && moyenne < 16) return "Bien";
    if (moyenne >= 16 && moyenne < 18) return "Très Bien";
    if (moyenne >= 18 && moyenne <= 20) return "Excellent";
    return "Note Invalide";
}

/**
 * @param {Array} etudiants 
 * @param {Function} predicat 
 * @returns {Array}
 */
function filtrerEtudiants(etudiants, predicat) {
    return etudiants.filter(predicat);
}

/**
 * @param {Array} etudiants 
 * @returns {Array}
 */
function classerParMoyenne(etudiants) {
    return [...etudiants].sort((a, b) => {
        return calculerMoyenne(b.notes) - calculerMoyenne(a.notes);
    });
}

/**
 * @param {Object} etudiant 
 */
function afficherBulletin(etudiant) {
    let moy = calculerMoyenne(etudiant.notes);
    let mention = obtenirMention(moy);
    console.log(`${etudiant.nom.padEnd(8)} : ${moy.toFixed(2)} — ${mention}`);
}


console.log("===== Résultats de la classe =====");
let etudiantsClasses = classerParMoyenne(etudiants);
etudiantsClasses.forEach(e => afficherBulletin(e));

console.log("\n-------------------");

let admis = filtrerEtudiants(etudiants, (e) => calculerMoyenne(e.notes) >= 10);
console.log(`Admis (${etudiants.length} → ${admis.length}) : ${admis.map(e => e.nom).join(", ")}`);

let bienPlus = filtrerEtudiants(etudiants, (e) => calculerMoyenne(e.notes) >= 13);
console.log(`Mention Bien+ : ${bienPlus.map(e => e.nom).join(", ")}`);