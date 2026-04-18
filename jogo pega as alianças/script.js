const cesto = document.getElementById('cesto');
const container = document.getElementById('jogo-container');
const scoreElement = document.getElementById('score');
let score = 0;

// Mover o cesto com o mouse ou toque
document.addEventListener('mousemove', (e) => {
    let x = e.clientX;
    cesto.style.left = x + 'px';
});

document.addEventListener('touchmove', (e) => {
    let x = e.touches[0].clientX;
    cesto.style.left = x + 'px';
});

function criarAlianca() {
    const alianca = document.createElement('div');
    alianca.className = 'alianca';
    alianca.innerHTML = '💍'; // Você pode trocar por 🌸 ou ❤️
    alianca.style.left = Math.random() * (window.innerWidth - 30) + 'px';
    alianca.style.top = '-50px';
    container.appendChild(alianca);

    let posicaoY = -50;
    let velocidade = Math.random() * 3 + 2; // Velocidades diferentes

    function cair() {
        posicaoY += velocidade;
        alianca.style.top = posicaoY + 'px';

        // Verificar se pegou a aliança (Colisão)
        const rectCesto = cesto.getBoundingClientRect();
        const rectAlianca = alianca.getBoundingClientRect();

        if (
            rectAlianca.bottom >= rectCesto.top &&
            rectAlianca.right >= rectCesto.left &&
            rectAlianca.left <= rectCesto.right &&
            rectAlianca.top <= rectCesto.bottom
        ) {
            score++;
            scoreElement.innerHTML = "Alianças: " + score;
            alianca.remove();
            return; // Para o loop desta aliança
        }

        // Remover se passar do fundo
        if (posicaoY > window.innerHeight) {
            alianca.remove();
        } else {
            requestAnimationFrame(cair);
        }
    }
    requestAnimationFrame(cair);
}

// Cria uma nova aliança a cada 1 segundo
setInterval(criarAlianca, 1000);