const input = require('readline-sync');

/**
 * @returns {Function} 
 */
const genererId = (() => {
    let compteur = 0;
    return () => {
        compteur++;
        return compteur.toString().padStart(3, '0');
    };
})();

/**
 * @param {string} nom 
 * @param {string} prenom 
 * @param {string} telephone 
 * @param {string} email 
 * @param {string} ville 
 * @returns {Object} 
 */
function creerContact(nom, prenom, telephone, email, ville) {
    return {
        id: genererId(),
        nom: nom.toUpperCase(),
        prenom: prenom,
        telephone: telephone,
        email: email,
        ville: ville
    };
}

/**
 * @param {Array<Object>} contacts 
 * @param {string} motCle
 * @returns {Array<Object>} 
 */
function rechercherContacts(contacts, motCle) {
    const recherche = motCle.toLowerCase();
    return contacts.filter(c => 
        c.nom.toLowerCase().includes(recherche) || 
        c.prenom.toLowerCase().includes(recherche) || 
        c.ville.toLowerCase().includes(recherche)
    );
}

/**
 * @param {Array<Object>} contacts 
 * @param {string} cle 
 * @returns {Array<Object>} 
 */
const trierContacts = (contacts, cle) => {
    return [...contacts].sort((a, b) => a[cle].localeCompare(b[cle]));
};

/**
 * @param {Object} c 
 * @returns {string} 
 */
function formaterContact(c) {
    return `[${c.id}] ${c.nom.padEnd(10)} ${c.prenom.padEnd(10)} — ${c.ville.padEnd(10)} | ${c.telephone} | ${c.email}`;
}


let carnet = [];
let enCours = true;

carnet.push(creerContact("Benali", "Mohamed", "0661234567", "m.benali@gmail.com", "Casablanca"));
carnet.push(creerContact("Tazi", "Youssef", "0683456789", "y.tazi@mail.com", "Fes"));

while (enCours) {
    console.log("\n===== Carnet d'adresses =====");
    console.log("1. Ajouter un contact");
    console.log("2. Rechercher");
    console.log("3. Afficher tous (triés par nom)");
    console.log("4. Quitter");
    
    const choix = input.question("> ");

    switch (choix) {
        case "1":
            console.log("\n--- Nouveau Contact ---");
            const nom = input.question("Nom : ");
            const prenom = input.question("Prenom : ");
            const tel = input.question("Telephone : ");
            const email = input.question("Email : ");
            const ville = input.question("Ville : ");
            
            const nouveau = creerContact(nom, prenom, tel, email, ville);
            carnet.push(nouveau);
            console.log("\n Contact ajouté avec succès !");
            break;

        case "2":
            const mot = input.question("\nEntrez un nom, prenom ou ville a rechercher : ");
            const resultats = rechercherContacts(carnet, mot);
            console.log(`\n--- Résultat(s) : ${resultats.length} ---`);
            resultats.forEach(c => console.log(formaterContact(c)));
            break;

        case "3":
            if (carnet.length === 0) {
                console.log("\nLe carnet est vide.");
            } else {
                const listeTriee = trierContacts(carnet, "nom");
                console.log("\n--- Liste complète (triée par Nom) ---");
                listeTriee.forEach(c => console.log(formaterContact(c)));
            }
            break;

        case "4":
            enCours = false;
            console.log("\nFermeture du programme...");
            break;

        default:
            console.log("\nOption invalide, veuillez réessayer.");
    }
}