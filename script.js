// Sélection 
const message = document.getElementById("message"); 
const changeTextBtn = document.getElementById("changeText"); 
const changeColorBtn = document.getElementById("changeColor"); 
const output = document.getElementById("output"); 
const nameInput = document.getElementById("nameInput"); 
// Clics 
changeTextBtn.addEventListener("click", () => { 
message.textContent = "Vous avez cliqué sur ‘Changer le texte’ !"; 
output.textContent = "Texte mis à jour avec succès."; 
}); 
changeColorBtn.addEventListener("click", () => { 
const colors = ["red", "green", "blue", "orange", "purple"]; 
const randomColor = colors[Math.floor(Math.random() * colors.length)]; 
message.style.color = randomColor; 
output.textContent = `Couleur changée en ${randomColor}.`; 
}); 
// Clavier 
nameInput.addEventListener("keyup", (event) => { 
output.textContent = `Vous avez tapé : ${event.target.value}`; 
}); 
// Souris 
message.addEventListener("mouseenter", () => { 
message.style.backgroundColor = "#fff9c4"; 
output.textContent = "La souris est sur le message."; 
}); 
message.addEventListener("mouseleave", () => { 
message.style.backgroundColor = "white"; 
output.textContent = "La souris a quitté le message."; 
}); 
// Création dynamique 
const newBtn = document.createElement("button"); 
newBtn.textContent = "Ajouter un paragraphe"; 
document.body.appendChild(newBtn); 
newBtn.addEventListener("click", () => { 
const p = document.createElement("p"); 
p.textContent = "Ce paragraphe a été créé dynamiquement !"; 
document.body.appendChild(p); 
});

//____________________________________________________________________________________________________________________
// Bouton clair/sombre
const SombreClair = document.createElement("button");
SombreClair.textContent = "Activer le mode sombre";
document.body.appendChild(SombreClair);

SombreClair.addEventListener("click", () => {
    if (document.body.style.backgroundColor === "black") {
        // Retour au thème clair
        document.body.style.backgroundColor = "white";
        document.body.style.color = "black";
        SombreClair.textContent = "Activer le mode sombre";
        output.textContent = "Thème clair activé";
    } else {
        // Activer le thème sombre
        document.body.style.backgroundColor = "black";
        document.body.style.color = "white";
        SombreClair.textContent = "Activer le mode clair";
        output.textContent = "Thème sombre activé";
    }
});

//___________________________________________________________________________________________________________________
//boutton "clickme" pour compter le nombre des clicks
const clickme = document.createElement("button");
clickme.textContent = "Click me";
document.body.appendChild(clickme);

let nbrClicks = 0;

// cette partie ajoute un paragraphe pour afficher le nombre des clicks
const nbrClicksOutput = document.createElement("p");
nbrClicksOutput.textContent = nbrClicks;
document.body.appendChild(nbrClicksOutput);

// cette partie gere l'evenement "click" du boutton "clickToCount" pour incrementer le compteur nbrClicks apres chaque click de boutton "nbrClicks" 
clickme.addEventListener("click", () => {
    nbrClicks++;
    nbrClicksOutput.textContent = " vous click "+nbrClicks+" fois" ;
});

//___________________________________________________________________________________________________________________
// cette parie ajoute un boutton pour retablir l'etat initial de la page
const resetBtn = document.createElement("button");
resetBtn.textContent = "Reset";
document.body.appendChild(resetBtn);

// cette partie gere l'evenement "click" du boutton resetBtn et recharger la page pour retablir l'etat initial de la page
resetBtn.addEventListener("click", () => {
    location.reload();
});