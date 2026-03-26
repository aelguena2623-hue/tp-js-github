const input = require('readline-sync');

/**
 * @param {string} dateArrivee 
 * @param {string} dateDepart 
 * @returns {number}
 */
function calculerNuits(dateArrivee, dateDepart) {
    const parseDate = (str) => {
        const [d, m, y] = str.split('/').map(Number);
        return new Date(y, m - 1, d);
    };
    const d1 = parseDate(dateArrivee);
    const d2 = parseDate(dateDepart);
    const diff = d2 - d1;
    return Math.max(0, diff / (1000 * 60 * 60 * 24));
}

/**
 * @param {number} prixNuit 
 * @param {number} nbNuits 
 * @param {string} typeClient 
 * @returns {number}
 */
function calculerPrixSejour(prixNuit, nbNuits, typeClient) {
    let total = prixNuit * nbNuits;
    const remises = { "standard": 0, "fidele": 0.1, "vip": 0.2 };
    let taux = remises[typeClient.toLowerCase()] || 0;
    return total * (1 - taux);
}

/**
 * @param {string} chambre 
 * @param {Array<Object>} reservations
 * @returns {boolean} 
 */
function verifierDisponibilite(chambre, reservations) {
    return !reservations.some(res => res.chambre === chambre);
}

/**
 * @param {string} nom 
 * @param {string} chambre 
 * @param {string} arrivee 
 * @param {string} depart 
 * @param {string} typeClient
 * @param {number} prixNuit 
 * @returns {Object}
 */
function creerReservation(nom, chambre, arrivee, depart, typeClient, prixNuit) {
    let nbNuits = calculerNuits(arrivee, depart);
    let prixTotal = calculerPrixSejour(prixNuit, nbNuits, typeClient);
    return { nom, chambre, arrivee, depart, typeClient, prixNuit, nbNuits, prixTotal };
}

/**
 
 * @param {Object} res 
 */
function afficherReservation(res) {
    console.log("\n===== Confirmation de Réservation =====");
    console.log(`Client  : ${res.nom}`);
    console.log(`Chambre : ${res.chambre}`);
    console.log(`Arrivée : ${res.arrivee}`);
    console.log(`Départ  : ${res.depart}`);
    console.log(`Durée   : ${res.nbNuits} nuits`);
    console.log(`Tarif   : ${res.prixNuit} DH/nuit`);
    console.log(`Statut  : Client ${res.typeClient}`);
    console.log("---------------------------------------");
    console.log(`Total   : ${res.prixTotal.toFixed(2)} DH`);
    console.log("=======================================\n");
}


let reservationsExistantes = [{ chambre: "101" }, { chambre: "102" }];

let nom = input.question("Nom du client : ");
let chambre = input.question("Numero de chambre : ");

if (verifierDisponibilite(chambre, reservationsExistantes)) {
    let arrivee = input.question("Date d'arrivee (JJ/MM/AAAA) : ");
    let depart = input.question("Date de depart (JJ/MM/AAAA) : ");
    let type = input.question("Type de client (standard/fidele/vip) : ");
    let prix = parseFloat(input.question("Prix par nuit (DH) : "));

    let maRes = creerReservation(nom, chambre, arrivee, depart, type, prix);
    afficherReservation(maRes);
} else {
    console.log("! Error: Cette chambre est deja reservee.");
}