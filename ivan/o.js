const botao = document.getElementById('btn-buscar');
const campoBusca = document.getElementById('campo-busca');
const resultado = document.getElementById('resultado');

async function buscarPersonagem() {
  const nome = campoBusca.value;

  if (nome.trim() === '') {
    resultado.innerHTML = '<p>Digite um nome para buscar.</p>';
    return;
  }

  resultado.innerHTML = '<p>Buscando...</p>';

  try {
    // Nova API do Naruto
    const url = `https://dattebayo-api.onrender.com/characters?page=1&name=${nome}`;

    const resposta = await fetch(url);
    const dados = await resposta.json();

    // Verifica se encontrou personagens
    if (!dados.characters || dados.characters.length === 0) {
      resultado.innerHTML = '<p>Nenhum personagem encontrado.</p>';
      return;
    }

    resultado.innerHTML = '';

    dados.characters.forEach((personagem) => {

      // Caso não tenha imagem
      const imagem = personagem.images && personagem.images.length > 0
        ? personagem.images[0]
        : 'https://via.placeholder.com/200x300?text=Sem+Imagem';

      resultado.innerHTML += `
        <div class="cartao">
          <img src="${imagem}" alt="${personagem.name}">
          
          <h3>${personagem.name}</h3>

          <p><strong>ID:</strong> ${personagem.id}</p>

          <p>
            <strong>Sexo:</strong> 
            ${personagem.personal?.sex || 'Desconhecido'}
          </p>

          <p>
            <strong>Aniversário:</strong> 
            ${personagem.personal?.birthdate || 'Desconhecido'}
          </p>

          <p>
            <strong>Rank:</strong> 
            ${personagem.rank?.ninjaRank?.['Part I'] || 'Desconhecido'}
          </p>
        </div>
      `;
    });

  } catch (erro) {
    console.error(erro);
    resultado.innerHTML = '<p>Erro ao buscar. Tente novamente.</p>';
  }
}

botao.addEventListener('click', buscarPersonagem);

// Buscar ao pressionar Enter
campoBusca.addEventListener('keydown', (evento) => {
  if (evento.key === 'Enter') {
    buscarPersonagem();
  }
});