
// STUVERA - Main JavaScript File

console.log("STUVERA is running!");
const boutonConnexion = document.getElementById("connexion");//yejib 3onser se connecter
const formulaireConnexion = document.getElementById("form-connexion");//yejim formulaire li 5abito

boutonConnexion.addEventListener("click", function(event)//yetana fi clic
 {
    event.preventDefault();//yemn3 rabit men sloulok iftirathi mte3o
    formulaireConnexion.hidden = false;// ithaher formulaire
});
const boutonInscription = document.getElementById("creer-compte");
const formulaireInscription = document.getElementById("form-inscription");

boutonInscription.addEventListener("click", function(event) {
    event.preventDefault();
    formulaireInscription.hidden = false;
});