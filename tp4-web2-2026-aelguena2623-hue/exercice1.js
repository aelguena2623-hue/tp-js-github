const input = require('readline-sync');

/**
 * Calcule le prix Toutes Taxes Comprises (TTC).
 * @param {number} prixHT - Le prix hors taxes.
 * @param {number} tauxTVA - Le pourcentage de la TVA (ex: 20).
 * @returns {number} Le prix incluant la TVA.
 */
function calculerTTC(prixHT, tauxTVA) {
    return prixHT + (prixHT * tauxTVA / 100);
}

/**
 * Applique une remise sur un montant donné.
 * @param {number} prix - Le montant initial.
 * @param {number} pourcentage - Le pourcentage de remise (ex: 10).
 * @returns {number} Le nouveau prix après déduction de la remise.
 */
function appliquerRemise(prix, pourcentage) {
    let montantRemise = (prix * pourcentage) / 100;
    return prix - montantRemise;
}

/**
 * Calcule la somme totale Hors Taxes d'une liste d'articles.
 * @param {Array<{prixHT: number, quantite: number}>} articles - Liste d'objets articles.
 * @returns {number} Le total cumulé HT.
 */
function calculerTotalHT(articles) {
    let total = 0;
    for (let i = 0; i < articles.length; i++) {
        total += articles[i].prixHT * articles[i].quantite;
    }
    return total;
}

/**
 * Affiche une facture détaillée dans la console.
 * @param {Array} articles - Tableau d'objets {nom, prixHT, quantite}.
 * @param {number} tauxTVA - Le taux de TVA à appliquer.
 * @param {number} remise - Le taux de remise à appliquer.
 */
function genererFacture(articles, tauxTVA, remise) {
    console.log("\n" + "=".repeat(25));
    console.log("        FACTURE");
    console.log("=".repeat(25));
    
    articles.forEach(art => {
        let sousTotal = art.prixHT * art.quantite;
        console.log(`${art.nom.padEnd(12)} x${art.quantite.toString().padEnd(3)} ${sousTotal.toFixed(2)} DH`);
    });
    
    console.log("-".repeat(25));

    let totalHT = calculerTotalHT(articles);
    let montantRemise = totalHT * (remise / 100);
    let totalApresRemise = totalHT - montantRemise;
    let montantTVA = (totalApresRemise * tauxTVA) / 100;
    let totalTTC = totalApresRemise + montantTVA;

    console.log(`Total HT      : ${totalHT.toFixed(2)} DH`);
    console.log(`Remise (${remise}%) : -${montantRemise.toFixed(2)} DH`);
    console.log(`TVA (${tauxTVA}%)    :  ${montantTVA.toFixed(2)} DH`);
    console.log("-".repeat(25));
    console.log(`TOTAL TTC     : ${totalTTC.toFixed(2)} DH`);
    console.log("=".repeat(25) + "\n");
}

// --- TEST ET INTERACTION ---

let mesArticles = [];
console.log("--- Saisie des articles ---");

for (let i = 1; i <= 3; i++) {
    console.log(`\nArticle n°${i}`);
    let nom = input.question("Nom : ");
    let prixHT = parseFloat(input.question("Prix HT (DH) : "));
    let quantite = parseInt(input.question("Quantite : "));
    
    // Une petite vérification pour éviter les erreurs de calcul
    if (isNaN(prixHT) || isNaN(quantite)) {
        console.log("Erreur : Veuillez saisir des nombres valides. On recommence l'article.");
        i--; 
        continue;
    }

    mesArticles.push({ nom, prixHT, quantite });
}

// Paramètres de la facture
let tvaAppliquee = 20; // 20%
let remiseAppliquee = 10; // 10%

// Appel final
genererFacture(mesArticles, tvaAppliquee, remiseAppliquee);