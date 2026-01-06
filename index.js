const inputForm = document.querySelector(".input-form");
inputForm.addEventListener("submit", fetchData);

async function fetchData(e) {
  e.preventDefault();
  try {
    let pokemonName = document.getElementById("pokemonName").value;
    const response = await fetch(
      `https://pokeapi.co/api/v2/pokemon/${pokemonName}`,
    );

    if (!response.ok) {
      throw new Error("cound not fetch the pokemon data.");
    }

    const data = await response.json();
    const pokemonSprite = data.sprites.front_default;
    const imgElement = document.getElementById("pokemonSprite");
    imgElement.src = pokemonSprite;
    imgElement.style.display = "block";
    pokemonName = "";
  } catch (error) {
    console.log(error);
    const errorAlert = document.getElementById("errorAlert");
    errorAlert.style.display = "block";
    document.getElementById("pokemonName").value = "";

    setTimeout(() => {
      errorAlert.style.display = "none";
    }, 3000);
  }
}
