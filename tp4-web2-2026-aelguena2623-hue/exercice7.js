const input = require('readline-sync');

/**
 * @param {Array<Object>} catalogue 
 * @returns {Object} 
 */
function creerCaisse(catalogue) {
    let panier = [];
    let promotion = { type: "none", valeur: 0 };

    return {
        /**
         * @param {string} code 
         * @param {number} quantite 
         */
        scanner: (code, quantite) => {
            const article = catalogue.find(a => a.code === code.toUpperCase());
            if (article) {
                panier.push({ ...article, quantite });
                console.log(`✓ Ajouté : ${article.nom} (x${quantite})`);
            } else {
                console.log(" Erreur : Code article introuvable !");
            }
        },

        /**
         * @param {string} type 
         * @param {number} valeur 
         */
        appliquerPromotion: (type, valeur) => {
            promotion = { type, valeur };
            console.log(`Promotion appliquée : ${valeur} (${type})`);
        },

        /**
         * @returns {Object} 
         */
        calculerTotal: () => {
            const sousTotal = panier.reduce((acc, art) => acc + (art.prix * art.quantite), 0);
            
            const calculerRemise = () => {
                if (promotion.type === "pourcentage") return sousTotal * (promotion.valeur / 100);
                if (promotion.type === "montantFixe") return promotion.valeur;
                return 0;
            };

            const remise = calculerRemise();
            return {
                sousTotal,
                remise,
                totalFinal: Math.max(0, sousTotal - remise)
            };
        },

        /**
         * @param {number} montantDonne 
         */
        afficherTicket: function(montantDonne) {
            const { sousTotal, remise, totalFinal } = this.calculerTotal();
            const monnaie = montantDonne - totalFinal;

            console.log("\n========== ÉPICERIE AL WAFA ==========");
            console.log("         Ticket de caisse");
            console.log("--------------------------------------");
            panier.forEach(art => {
                const ligne = `${art.nom.padEnd(18)} x${art.quantite}`;
                const prixLigne = (art.prix * art.quantite).toFixed(2);
                console.log(`${ligne} ${prixLigne.padStart(10)} DH`);
            });
            console.log("--------------------------------------");
            console.log(`Sous-total         : ${sousTotal.toFixed(2).padStart(10)} DH`);
            if (remise > 0) {
                console.log(`Promotion          : -${remise.toFixed(2).padStart(9)} DH`);
            }
            console.log("--------------------------------------");
            console.log(`TOTAL              : ${totalFinal.toFixed(2).padStart(10)} DH`);
            console.log("--------------------------------------");
            console.log(`Montant reçu       : ${montantDonne.toFixed(2).padStart(10)} DH`);
            console.log(`Monnaie rendue     : ${monnaie.toFixed(2).padStart(10)} DH`);
            console.log("======================================");
            console.log("     Merci pour votre visite !");
            console.log("======================================\n");
        },

        estVide: () => panier.length === 0
    };
}


const catalogue = [
    { code: "L01", nom: "Lait demi-ecreme", prix: 9.00 },
    { code: "P02", nom: "Pain de mie", prix: 12.50 },
    { code: "Y03", nom: "Yaourt nature", prix: 5.50 },
    { code: "J04", nom: "Jus d'orange", prix: 15.00 }
];

const maCaisse = creerCaisse(catalogue);
let sessionOuverte = true;

console.log("=== Bienvenue à l'Épicerie Al Wafa ===");

while (sessionOuverte) {
    console.log("\n1. Scanner un article");
    console.log("2. Appliquer une promo");
    console.log("3. Encaisser et imprimer");
    console.log("4. Quitter");

    const choix = input.question("> ");

    switch (choix) {
        case "1":
            const code = input.question("Code article (L01, P02...) : ");
            const qte = parseInt(input.question("Quantite : "));
            if (qte > 0) maCaisse.scanner(code, qte);
            else console.log("Quantité invalide.");
            break;

        case "2":
            const type = input.question("Type (pourcentage / montantFixe) : ");
            const val = parseFloat(input.question("Valeur : "));
            maCaisse.appliquerPromotion(type, val);
            break;

        case "3":
            if (maCaisse.estVide()) {
                console.log("Le panier est vide !");
            } else {
                const totalAPayer = maCaisse.calculerTotal().totalFinal;
                console.log(`\nTotal à payer : ${totalAPayer.toFixed(2)} DH`);
                const cash = parseFloat(input.question("Montant donné par le client : "));
                
                if (cash >= totalAPayer) {
                    maCaisse.afficherTicket(cash);
                    sessionOuverte = false; 
                } else {
                    console.log("Montant insuffisant !");
                }
            }
            break;

        case "4":
            sessionOuverte = false;
            console.log("Fermeture...");
            break;

        default:
            console.log("Choix incorrect.");
    }
}