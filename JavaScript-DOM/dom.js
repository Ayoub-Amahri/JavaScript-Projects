let titre = document.querySelector("h1");
console.log(titre);

titre.innerHTML = "Bienvenue en JavaScript DOM";


titre.style.color = "blue";
titre.style.fontSize = "40px";



let btn = document.querySelector("#btn");

btn.onclick = function(){
    alert("Button cliqué !");
};



let input = document.querySelector("#nom");
let afficher = document.querySelector("#afficher");

afficher.onclick = function(){
    alert("Bonjour " + input.value);
};



let ajouter = document.querySelector("#ajouter");

ajouter.onclick = function(){

    let p = document.createElement("p");

    p.innerHTML = "Nouveau paragraphe";

    document.body.appendChild(p);
};



let supprimer = document.querySelector("#supprimer");

supprimer.onclick = function(){

    let paragraphe = document.querySelector("p");

    paragraphe.remove();
};



let form = document.querySelector("#formulaire");

form.onsubmit = function(e){

    let email = document.querySelector("#email");

    if(email.value == ""){

        e.preventDefault();

        alert("Veuillez remplir le champ email");
    }
};