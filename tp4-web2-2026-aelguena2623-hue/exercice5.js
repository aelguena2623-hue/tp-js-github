const input = require('readline-sync');

/**
 * @param {Array} depenses
 * @param {string} description 
 * @param {number} montant
 * @param {string} categorie 
 * @returns {Array}
 */
function ajouterDepense(depenses, description, montant, categorie) {
    depenses.push({ description, montant, categorie });
    return depenses;
}

/**
 * @param {Array} depenses 
 * @returns {Object}
 */
function totalParCategorie(depenses) {
    return depenses.reduce((acc, current) => {
        let cat = current.categorie;
        acc[cat] = (acc[cat] || 0) + current.montant;
        return acc;
    }, {});
}

/**
 * @param {Array} depenses 
 * @param {number} seuil 
 * @returns {Array}
 */
function depensesSupA(depenses, seuil) {
    return depenses.filter(function(d) {
        return d.montant > seuil;
    });
}

/**
 * @param {Array} depenses 
 * @param {Function} transformation 
 * @returns {Array}
 */
function appliquerSurDepenses(depenses, transformation) {
    return depenses.map(d => ({
        ...d,
        montant: transformation(d.montant)
    }));
}

/**
 
 * @param {Array} depenses 
 * @param {number} budget 
 */
function rapportMensuel(depenses, budget) {
    let total = depenses.reduce((sum, d) => sum + d.montant, 0);
    let restant = budget - total;
    let parCat = totalParCategorie(depenses);

    console.log(`\n===== Rapport Mensuel — Budget : ${budget} DH =====`);
    console.log(`Total dépensé     : ${total} DH`);
    console.log(`Budget restant    : ${restant} DH`);

    console.log("\nPar catégorie :");
    for (let cat in parCat) {
        console.log(`  ${cat.padEnd(12)} : ${parCat[cat]} DH`);
    }

    let maxCat = Object.keys(parCat).reduce((a, b) => parCat[a] > parCat[b] ? a : b);
    console.log(`\nCatégorie la plus coûteuse : ${maxCat}`);

    let top3 = [...depenses].sort((a, b) => b.montant - a.montant).slice(0, 3);
    console.log("\nTop 3 des dépenses :");
    top3.forEach((d, i) => {
        console.log(`  ${i + 1}. ${d.description.padEnd(18)} : ${d.montant} DH`);
    });
}


let depenses = [
    { description: 'Courses supermarché', montant: 350, categorie: 'alimentation' },
    { description: 'Abonnement internet',  montant: 200, categorie: 'factures'     },
    { description: 'Restaurant',           montant: 180, categorie: 'alimentation' },
    { description: 'Essence',              montant: 250, categorie: 'transport'    },
    { description: 'Cinéma',               montant:  80, categorie: 'loisirs'      },
    { description: 'Électricité',          montant: 320, categorie: 'factures'     },
    { description: 'Bus mensuel',          montant: 120, categorie: 'transport'    },
];

console.log("--- Ajouter une dépense ---");
let desc = input.question("Description : ");
let mnt = parseFloat(input.question("Montant : "));
let cat = input.question("Categorie : ");
ajouterDepense(depenses, desc, mnt, cat);

let depensesInflatees = appliquerSurDepenses(depenses, (m) => Math.round(m * 1.05));

rapportMensuel(depensesInflatees, 2000);