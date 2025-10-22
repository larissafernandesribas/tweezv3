const fs = require('fs');
const path = require('path');

const jogosParaApagar = [
  
];


const pasta = path.join(__dirname);


jogosParaApagar.forEach((jogo) => {
  const caminho = path.join(pasta, jogo);
  if (fs.existsSync(caminho)) {
    fs.unlinkSync(caminho);
    console.log(`✅ ${jogo} apagado com sucesso`);
  } else {
    console.log(`⚠️ ${jogo} não encontrado`);
  }
});
