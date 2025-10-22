const fs = require("fs");
const path = require("path");

let jogos;
try {
  jogos = require("./jogos.json");
} catch (err) {
  console.error("Erro ao carregar jogos.json:", err.message);
  process.exit(1);
}


const pastaProjeto = __dirname;


function gerarHTML(jogo) {
  return `
<!DOCTYPE html>
<html lang="pt-br">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <link rel="stylesheet" href="jogopag.css"/>
</head>
<body>

<div class="navbar">
<p>TWEEZ</p>
<img src="imagens/mascote.jpg" alt="mascote"> 
</div>    

<div class="container">
   
    <div class="iframej">
    <iframe src="${jogo.iframe}" id="jogo" frameborder="0" scrolling="no"></iframe>
    </div>

   <div class="game-buttons">
   <button id="fullscreenBtn">Tela Cheia</button>
   <button id="reloadBtn">Reiniciar</button>
   <button id="favBtn">Favoritar</button>
   </div>

<h1>${jogo.nome}</h1>
<p>${jogo.descricao}</p>
</div>

<div class="btnvoltar">
<button><a href="index.html">voltar</a></button>
</div>

<script>
    const jogo = document.getElementById("jogo");
    const fullscreenBtn = document.getElementById("fullscreenBtn");
    const reloadBtn = document.getElementById("reloadBtn");
    const favBtn = document.getElementById("favBtn");

    fullscreenBtn.addEventListener("click", () => {
        if (jogo.requestFullscreen) {
            jogo.requestFullscreen();
        } else if (jogo.webkitRequestFullscreen) {
            jogo.webkitRequestFullscreen();
        } else if (jogo.msRequestFullscreen) {
            jogo.msRequestFullscreen();
        }
    });

    reloadBtn.addEventListener("click", () => {
        jogo.src = jogo.src;
    });

    let favoritado = false;
    favBtn.addEventListener("click", () => {
        favoritado = !favoritado;
        favBtn.textContent = favoritado ? "Favoritado" : "Favoritar";
    });
</script>

</body>
</html>
`;
}


jogos.forEach(jogo => {
  const nomeArquivo = path.join(pastaProjeto, jogo.link); 


  if (!fs.existsSync(nomeArquivo)) {
    try {
      fs.writeFileSync(nomeArquivo, gerarHTML(jogo), "utf-8");
      console.log(`✅ Arquivo criado: ${nomeArquivo}`);
    } catch (err) {
      console.error(`❌ Erro ao criar arquivo do jogo ${jogo.nome}:`, err.message);
    }
  } else {
    console.log(`⚠️ Arquivo já existe, pulando: ${nomeArquivo}`);
  }
});

console.log("Processo finalizado!");
