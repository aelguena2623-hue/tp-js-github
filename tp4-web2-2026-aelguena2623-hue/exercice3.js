const input = require('readline-sync');

const madToEur = (montant) => montant * 0.093;
const madToUsd = (montant) => montant * 0.099;
const madToGbp = (montant) => montant * 0.080;

/**
 * @param {number} montant 
 * @param {function} fonctionConversion 
 * @param {string} nomDevise 
 */
function convertir(montant, fonctionConversion, nomDevise) {
    let resultat = fonctionConversion(montant);
    console.log(`${nomDevise} : ${resultat.toFixed(2)}`);
}

const celsiusToFahrenheit = (c) => (c * 9/5) + 32;
const celsiusToKelvin = (c) => c + 273.15;


function tableauConversions(tempMin, tempMax, pas) {
    console.log("\n=== Tableau de températures ===");
    console.log("Celsius | Fahrenheit | Kelvin");
    console.log("--------|------------|--------");
    
    for (let c = tempMin; c <= tempMax; c += pas) {
        let f = celsiusToFahrenheit(c).toFixed(2);
        let k = celsiusToKelvin(c).toFixed(2);
        
        console.log(`${c.toString().padStart(7)} | ${f.padStart(10)} | ${k.padStart(8)}`);
    }
}



let montantMAD = parseFloat(input.question("Entrez le montant en MAD : "));
let tempCelsius = parseFloat(input.question("Entrez la temperature en Celsius : "));

console.log(`\n=== Conversions pour ${montantMAD} MAD ===`);
convertir(montantMAD, madToEur, "EUR");
convertir(montantMAD, madToUsd, "USD");
convertir(montantMAD, madToGbp, "GBP");

tableauConversions(0, 40, 10);