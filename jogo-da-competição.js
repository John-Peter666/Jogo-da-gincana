const numeroSecreto = Math.floor(Math.random() * 100) + 1;
const botaoEnviar = document.getElementById('botao');
const inputNumero = document.getElementById('numero');
const resultado = document.getElementById('resultado');
let tentativas = 0; 
let pontos = 10;
const telaAdivinhacao = document.getElementById('tela-adivinhacao');
const telaWhackAMole = document.getElementById('mole');
const spanPontos = document.getElementById('pontos');
const cabecalho = document.getElementById('cabecalho');

let currMoleTile;
let moleInterval;
let timerInterval;
let tempoRestante = 20;

let botaoFinal;
let timerFinalInterval; // Novo intervalo para o timer final
let tempoFinalRestante = 5; // Tempo inicial do jogo final

document.addEventListener('DOMContentLoaded', () => {
    botaoEnviar.addEventListener('click', checarNumero);
});

function checarNumero(){
    const numeroDigitado = parseInt(inputNumero.value);
    resultado.textContent = '';
    tentativas++;
    pontos--;
    spanPontos.textContent = pontos;

    if (isNaN(numeroDigitado)){
        resultado.textContent = "Eu disse NÚMERO bobão >:p";
        return;
    }

    if(numeroDigitado == numeroSecreto){
        resultado.textContent = `PARABÊNS, VOCÊ ACERTOU O NÚMERO EM ${tentativas} TENTATIVAS! :D`;
        setTimeout(iniciarWhackAMole, 8000);
    } else if(numeroDigitado < numeroSecreto){
        resultado.textContent = "O número é maior! Tente novamente :p";
    } else {
        resultado.textContent = "O número é menor! Tente novamente :p";
    }
}

function iniciarWhackAMole(){
    telaAdivinhacao.classList.add('esconder');
    cabecalho.classList.add('esconder');
    
    telaWhackAMole.classList.remove('esconder');
    document.getElementById('board').classList.remove('esconder');
    
    if (moleInterval) clearInterval(moleInterval);
    if (timerInterval) clearInterval(timerInterval);

    arrumarTabuleiro();

    moleInterval = setInterval(colocarMole, 500);
    timerInterval = setInterval(contarTempo, 1000);
}

function arrumarTabuleiro(){
    const board = document.getElementById("board");
    if (!board) {
        console.error("Elemento com ID 'board' não encontrado.");
        return;
    }
    board.innerHTML = ''; 

    for(let i = 0; i < 9; i++){
        let tile = document.createElement("div");
        tile.id = i.toString();
        tile.addEventListener("click", selectTile);
        board.appendChild(tile);
    }
}

function getRandomTile(){
    let num = Math.floor(Math.random() * 9);
    return num.toString();
}

function colocarMole(){
    if(currMoleTile){
        currMoleTile.innerHTML = "";
    }
    let mole = document.createElement("img");
    mole.src = "./monty-mole.png";
    let num = getRandomTile();
    currMoleTile= document.getElementById(num);
    
    if (currMoleTile) {
        currMoleTile.appendChild(mole);
    }
}

function selectTile(){
    if(this == currMoleTile){
        pontos+=1;
        document.getElementById("pontos").innerText = pontos;
    }
}

function contarTempo() {
    tempoRestante--;
    document.getElementById("tempo").innerText = tempoRestante;
    
    if (tempoRestante <= 0) {
        finalizarJogoWhackAMole();
    }
}

function finalizarJogoWhackAMole() {
    clearInterval(moleInterval);
    clearInterval(timerInterval);

    telaWhackAMole.classList.add('esconder');
    iniciarJogoFinal();
}

function iniciarJogoFinal() {
    const telaFinal = document.getElementById('tela-final');
    if (telaFinal) {
        telaFinal.classList.remove('esconder');
    }

    // Reseta o tempo do jogo final e exibe
    tempoFinalRestante = 8;
    document.getElementById('timer-final-span').innerText = tempoFinalRestante;

    // Inicia o cronômetro do jogo final
    timerFinalInterval = setInterval(contarTempoFinal, 1000);

    botaoFinal = document.getElementById('botao-final');
    if (botaoFinal) {
        botaoFinal.addEventListener('click', () => {
            pontos += 1;
            document.getElementById("pontos").innerText = pontos;
        });
    }
}

function contarTempoFinal() {
    tempoFinalRestante--;
    document.getElementById('timer-final-span').innerText = tempoFinalRestante;

    if (tempoFinalRestante <= 0) {
        clearInterval(timerFinalInterval); // Para o cronômetro do jogo final
        finalizarTudo();
    }
}

function finalizarTudo() {
    const telaFinal = document.getElementById('tela-final');
    if (telaFinal) {
        telaFinal.classList.add('esconder');
    }

    const containerPontos = document.getElementById('container-pontos');
    if (containerPontos) {
        containerPontos.style.width = 'auto';
        containerPontos.style.padding = '20px 40px';
    }

    const paragrafoPontos = document.querySelector('.pontos');
    if (paragrafoPontos) {
        paragrafoPontos.innerHTML = `PARABÉNS! VOCÊ GANHOU ${pontos} PONTOS ;D`;
    }
}