function infosEtudiant(nom, note) {
    let status = (note >= 10) ? "Admis" : "Ajourné";
    return `${nom} : ${note}/20 → ${status}`;
}

// Test
console.log(infosEtudiant("Hiba", 14)); // Hiba : 14/20 → Admis
console.log(infosEtudiant("Ahmed", 8));  // Ahmed : 8/20 → Ajourné