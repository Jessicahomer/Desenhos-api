const container = document.getElementById("cards-container");

fetch("https://rickandmortyapi.com/api/character")
  .then(res => res.json())
  .then(data => {

    data.results.forEach(personagem => {

      // 🔤 Tradução do status
      let statusTraduzido = "";

      if (personagem.status === "Alive") {
        statusTraduzido = "Vivo";
      } else if (personagem.status === "Dead") {
        statusTraduzido = "Morto";
      } else {
        statusTraduzido = "Desconhecido";
      }

      // 🔤 Tradução da espécie
      let especieTraduzida = "";

      switch (personagem.species) {
        case "Human":
          especieTraduzida = "Humano";
          break;
        case "Alien":
          especieTraduzida = "Alienígena";
          break;
        case "Robot":
          especieTraduzida = "Robô";
          break;
        case "Animal":
          especieTraduzida = "Animal";
          break;
        default:
          especieTraduzida = personagem.species;
      }

      // 🌍 Tradução da origem
      let origemTraduzida = personagem.origin.name;

// tradução base
if (origemTraduzida === "unknown") {
  origemTraduzida = "Desconhecida";
} else {
  origemTraduzida = origemTraduzida
    .replace("Earth", "Terra")
    .replace("Mars", "Marte")

    // traduções extras dentro dos parênteses
    .replace("Replacement Dimension", "Dimensão Substituta")
    .replace("Dimension", "Dimensão");
}

      const card = document.createElement("div");
      card.classList.add("card");

      card.innerHTML = `
        <div class="card-header">
          <h3>${personagem.name}</h3>
          <span class="heart">❤</span>
        </div>

        <img src="${personagem.image}" alt="${personagem.name}">

        <div class="card-body">
          <p><strong>Status:</strong> ${statusTraduzido}</p>
          <p><strong>Espécie:</strong> ${especieTraduzida}</p>
          <p><strong>Origem:</strong> ${origemTraduzida}</p>
        </div>
      `;

      // 💖 coração clicável
      const heart = card.querySelector(".heart");

      heart.addEventListener("click", function() {
        this.style.color = this.style.color === "gray" ? "red" : "gray";
      });

      container.appendChild(card);
    });

  })
  .catch(error => console.log("Erro:", error));