const bouton = document.querySelector(".bouton-malicieux");
const phrases = ["Raté !🤪","Trop lent!", "Bleah !", "Nananère !", 
    "Tu rages hein !", "Stresse pas, c'est pas noté !", "Accélère !", 
    "Oh lala", "Haha", "Pfff🤣", "Mal visé!","Péter !", "Essaie ça", 
    "Et bah non !", "Siuuu", "T'essaies vraiment de me toucher ?", 
    "Pas là !", "Atchoum", "J'ai pris une poussière."
]

let essais = 0;
function move1(){
    essais = essais + 1;
    if (essais >= 20){
        bouton.textContent = "Bravo, tu m'as eu !";
        bouton.style.fontSize = "12px";
        bouton.style.padding = "4px";
        bouton.style.backgroundColor = "green";
        return;
    }
    if (essais === 12) {
        bouton.textContent = "Qu'est-ce qui se passe ?😧";
        bouton.style.backgroundColor = "red";
    }
    else {
        bouton.textContent = phrases[essais - 1];
    }
    const x = Math.random() * 80;
    const y = Math.random() * 80;
    bouton.style.left = x + "%";
    bouton.style.top = y + "%";
    console.log(essais);
}
bouton.addEventListener("pointerenter", move1);
function ouvrir() {
    if (essais >= 20) {
        window.location.href = "felicitations.html";
    }
}
bouton.addEventListener("click", ouvrir);
const engrenage = document.querySelector(".engrenage");
const panneau = document.querySelector(".panneau");
function basculer(){
    panneau.hidden = !panneau.hidden
};
engrenage.addEventListener("click", basculer)

