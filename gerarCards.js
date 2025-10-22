async function gerarCards() {
  try {
    const resposta = await fetch("jogos.json");
    const jogos = await resposta.json();

    const lista = document.getElementById("lista-jogos");
    const botoes = lista.querySelector(".botoes2");

    jogos.forEach(jogo => {
      const card = document.createElement("div");
      card.classList.add("container");
      card.setAttribute("data-categoria", jogo.categoria);

     
      let linkJogo = jogo.link;

   
      if (!linkJogo.startsWith("http")) {
        linkJogo = jogo.link; 
      }

      card.innerHTML = `
        <img src="${jogo.imagem}" alt="${jogo.nome}">
        <h1><a href="${linkJogo}">${jogo.nome}</a></h1>
      `;

      lista.insertBefore(card, botoes);
    });

    ativarFiltro();
  } catch (erro) {
    console.error("Erro ao carregar jogos.json:", erro);
  }
}

function ativarFiltro() {
  const botoes = document.querySelectorAll(".filtros button");

  botoes.forEach(botao => {
    botao.addEventListener("click", () => {
      const filtro = botao.getAttribute("data-filtro");
      const cards = document.querySelectorAll(".container");

      cards.forEach(card => {
        const categoria = card.getAttribute("data-categoria");
        if (filtro === "todos" || categoria === filtro) {
          card.style.display = "block";
        } else {
          card.style.display = "none";
        }
      });
    });
  });
}

document.addEventListener("DOMContentLoaded", gerarCards);