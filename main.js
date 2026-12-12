async function chargerProduits() {  
const reponse = await fetch("produits.json");  
const donnees = await reponse.json();  
afficherProduits(donnees.produits); 
};

function afficherProduits(produits) { 
const conteneur = document.getElementById("catalogue");  
conteneur.innerHTML = "";
};
const image = document.getElementById("image");
const nom =  document. getElementById("nom");
const prix = document.getElementsByClassName("prix");
 produits.forEach(function (p) {    
const enStock = p.stock > 0;    
const carte = document.createElement("article");    
carte.className = "carte";    
carte.innerHTML = `
 };

if(stock ===0) {
console.log("repture de stock");
};