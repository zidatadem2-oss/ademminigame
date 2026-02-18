// Jeu 1 : Devine le nombre
let nombreSecret = Math.floor(Math.random() * 10) + 1;

function verifierNombre() {
    let input = document.getElementById("inputNombre").value;
    let resultat = document.getElementById("resultatNombre");
    if (input == nombreSecret) {
        resultat.textContent = "Bravo ! Tu as trouvé le nombre ! 🎉";
    } else {
        resultat.textContent = "Essaie encore ! 😅";
    }
}

// Jeu 2 : Clicker
let compteur = 0;
function clicker() {
    compteur++;
    document.getElementById("compteur").textContent = compteur;
}