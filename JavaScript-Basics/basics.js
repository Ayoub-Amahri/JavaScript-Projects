// VARIABLES
let nom = "Ayoub";
const age = 19;
console.log("Nom :", nom);
console.log("Age :", age);





// CONDITIONS
let note = 15;
if(note >= 10){
    console.log("Admis");
}else{
    console.log("Non admis");
}






// SWITCH
let jour = 2;
switch(jour){
    case 1:
        console.log("Lundi");
        break;
    case 2:
        console.log("Mardi");
        break;
    default:
        console.log("Jour inconnu");
}







// LOOPS
// FOR
for(let i = 1; i <= 5; i++){
    console.log("For :", i);
}





// WHILE
let x = 1;
while(x <= 5){
    console.log("While :", x);
    x++;
}





// DO WHILE
let y = 1;
do{
    console.log("Do While :", y);
    y++;
}while(y <= 5);





// FUNCTIONS
function addition(a, b){
    return a + b;
}
console.log("Addition :", addition(5, 3));





// ARRAYS
let fruits = ["Pomme", "Banane", "Orange"];
console.log(fruits);
fruits.push("Fraise");
console.log(fruits);
fruits.pop();
console.log(fruits);
console.log("Length :", fruits.length);





// OBJECTS
let etudiant = {
    nom: "Ayoub",
    age: 19,
    ville: "Rabat"
};
console.log(etudiant.nom);
console.log(etudiant.age);
console.log(etudiant.ville);




// EXERCICE : PAIR OU IMPAIR
let nombre = 7;
if(nombre % 2 == 0){
    console.log("Pair");
}else{
    console.log("Impair");
}






// EXERCICE : TABLE DE MULTIPLICATION
let table = 5;
for(let i = 1; i <= 10; i++){
    console.log(table + " x " + i + " = " + (table * i));
}





// EXERCICE : SOMME DES NOMBRES
let somme = 0;
for(let i = 1; i <= 10; i++){
    somme += i;
}
console.log("Somme :", somme);