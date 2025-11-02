// Variável para guardar o ID do baralho
let deckId = null;

// FUNÇÃO 1: CRIAR BARALHO
async function criarBaralho() {
    document.getElementById('status').textContent = "Criando baralho...";

    try {
        // FAZENDO A PRIMEIRA REQUISIÇÃO
        const resposta = await fetch('https://deckofcardsapi.com/api/deck/new/shuffle/?deck_count=1');

        // TRATAMENTO DOS DADOS - Convertendo resposta para JSON
        const dados = await resposta.json();

        // VERIFICANDO se deu certo
        if (dados.success) {
            deckId = dados.deck_id; // Guardando o ID do baralho
            document.getElementById('restantes').textContent = dados.remaining;
            document.getElementById('status').textContent = "Baralho criado! Agora clique em PUXAR CARTA";
            document.getElementById('btnPuxar').disabled = false;

            console.log("BARALHO CRIADO:", dados);
        } else {
            document.getElementById('status').textContent = "Erro ao criar baralho";
        }
    } catch (erro) {
        document.getElementById('status').textContent = "Erro de conexão";
        console.error("Erro:", erro);
    }
}

// FUNÇÃO 2: PUXAR CARTA
async function puxarCarta() {
    if (!deckId) return;

    document.getElementById('status').textContent = "Puxando carta...";

    try {
        // FAZENDO A SEGUNDA REQUISIÇÃO
        const resposta = await fetch(`https://deckofcardsapi.com/api/deck/${deckId}/draw/?count=1`);

        // TRATAMENTO DOS DADOS - Convertendo resposta para JSON
        const dados = await resposta.json();

        // VERIFICANDO se deu certo
        if (dados.success && dados.cards.length > 0) {
            const carta = dados.cards[0];

            // ATUALIZANDO A TELA
            document.getElementById('restantes').textContent = dados.remaining;
            document.getElementById('carta').innerHTML = `
                        <img src="${carta.image}" alt="${carta.value} de ${carta.suit}">
                        <p><strong>${traduzirCarta(carta.value)} de ${traduzirNaipe(carta.suit)}</strong></p>
                    `;
            document.getElementById('status').textContent = "Carta puxada com sucesso!";

            console.log("CARTA PUXADA:", carta);
        }
    } catch (erro) {
        document.getElementById('status').textContent = "Erro ao puxar carta";
        console.error("Erro:", erro);
    }
}

// FUNÇÕES PARA TRADUZIR
function traduzirCarta(valor) {
    const traducoes = {
        'ACE': 'Ás', 'KING': 'Rei', 'QUEEN': 'Rainha', 'JACK': 'Valete'
    };
    return traducoes[valor] || valor;
}

function traduzirNaipe(naipe) {
    const traducoes = {
        'HEARTS': 'Copas', 'DIAMONDS': 'Ouros', 'CLUBS': 'Paus', 'SPADES': 'Espadas'
    };
    return traducoes[naipe] || naipe;
}