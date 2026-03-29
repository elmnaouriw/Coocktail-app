const form = document.querySelector("form");
form.addEventListener("submit", function (e) {
    e.preventDefault();
    const query = document.querySelector("input").value;
    if (query === " " || query.length < 3) {
        alert("Erreur De saisie");
        return;
    }
    const container = document.querySelector(".results.cards")
    container.innerHTML = "<p>Chargement...</p>";
    fetch(`https://www.thecocktaildb.com/api/json/v1/1/search.php?s=${query}`)
        .then(response => response.json())
        .then(data => {
            afficherResultats(data.drinks);
        })
        .catch(error => {
            container.innerHTML = "<p>Erreur, réessayez plus tard</p>";
        });
});
function afficherResultats(drinks) {
    const container = document.querySelector(".results.cards");
    container.innerHTML = "";
    if (drinks === null) {
        container.innerHTML = "<p>Aucun cocktail trouvé.</p>";
        return;
    }
    drinks.forEach(function (cocktail) {
        const carte = document.createElement("div");
        carte.className = "card";
        carte.innerHTML = `
            <img src="${cocktail.strDrinkThumb}" alt="${cocktail.strDrink}">
            <h3>${cocktail.strDrink}</h3>
            <p>${cocktail.strAlcoholic}</p>
        `;
        carte.addEventListener("click", function (e) {
            afficherDetail(cocktail);
        });
        container.appendChild(carte);
    });
}
function afficherDetail(cocktail) {
    const detail = document.querySelector("#details-section");
detail.innerHTML = `
    <h3>${cocktail.strDrink}</h3>
    <p><strong>Catégorie :</strong> ${cocktail.strCategory}</p>
    <p><strong>Instructions :</strong> ${cocktail.strInstructions}</p>
`;
}