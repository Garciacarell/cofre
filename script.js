
/* DECLARAÇÃO DAS VARIÁVEIS */

let senhaSecreta;
let tentativas = 0;
let limiteTentativas = 7;

let numerosTentados = [];

const formulario = document.getElementById("formulario");
const campoSenha = document.getElementById("senha");

const mensagem = document.getElementById("mensagem");
const contador = document.getElementById("contador");
const restantes = document.getElementById("restantes");
const alerta = document.getElementById("alerta");

const imagemCofre = document.getElementById("imagemCofre");
const statusCofre = document.getElementById("statusCofre");

const botaoTentar = document.getElementById("botaoTentar");

const overview = document.getElementById("overview");
const tituloFinal = document.getElementById("tituloFinal");
const mensagemFinal = document.getElementById("mensagemFinal");
const iconeFinal = document.getElementById("iconeFinal");


/* GERAR SENHA ALEATÓRIA */

function gerarSenha() {
    senhaSecreta = Math.floor(Math.random() * 50) + 1;
}


/* ATUALIZAR CONTADOR */

function atualizarContador() {
    contador.innerHTML = tentativas + " / " + limiteTentativas;
    restantes.innerHTML = limiteTentativas - tentativas;
}


/* FINALIZAR JOGO */

function finalizarJogo(vitoria) {

    campoSenha.disabled = true;
    botaoTentar.disabled = true;

    if (vitoria) {

        tituloFinal.innerHTML = "Cofre desbloqueado!";

        mensagemFinal.innerHTML =
            "Parabéns! Você descobriu a senha em " +
            tentativas + " tentativa(s)!";

        iconeFinal.innerHTML = "🔓";

    } else {

        tituloFinal.innerHTML = "Fim de jogo!";

        mensagemFinal.innerHTML =
            "Você utilizou todas as tentativas. A senha era " +
            senhaSecreta + ".";

        iconeFinal.innerHTML = "🔒";

        tituloFinal.style.color = "#ff8585";
    }

    overview.hidden = false;
}


/* VERIFICAR SENHA */

function verificarSenha(event) {

    event.preventDefault();

    let numero = Number(campoSenha.value);

    // Verificar campo vazio

    if (campoSenha.value.trim() === "") {

        mensagem.innerHTML = "Digite um número!";
        mensagem.className = "erro";

        return;
    }

    // Verificar número válido

    if (!Number.isInteger(numero) || numero < 1 || numero > 50) {

        mensagem.innerHTML =
            "Digite um número inteiro entre 1 e 50!";

        mensagem.className = "erro";

        campoSenha.value = "";

        return;
    }

    // Verificar número repetido

    if (numerosTentados.includes(numero)) {

        mensagem.innerHTML = "Você já tentou esse número!";
        mensagem.className = "erro";

        campoSenha.value = "";

        return;
    }

    // Contabilizar tentativa

    numerosTentados.push(numero);

    tentativas++;

    atualizarContador();


    // Verificar se acertou

    if (numero === senhaSecreta) {

        mensagem.innerHTML = "Senha correta! 🎉";
        mensagem.className = "sucesso";

        imagemCofre.src = "img/cofre-aberto.png";
        imagemCofre.alt = "Cofre aberto";

        imagemCofre.classList.add("aberto");

        statusCofre.innerHTML = "COFRE DESBLOQUEADO";
        statusCofre.classList.add("desbloqueado");

        finalizarJogo(true);

        return;
    }


    // Verificar se a senha é maior ou menor

    if (numero < senhaSecreta) {

        mensagem.innerHTML = "A senha é maior!";
        mensagem.className = "dica";

    } else {

        mensagem.innerHTML = "A senha é menor!";
        mensagem.className = "erro";
    }


    // Verificar tentativas restantes

    let quantidadeRestante = limiteTentativas - tentativas;

    if (quantidadeRestante <= 2 && quantidadeRestante > 0) {

        alerta.innerHTML =
            "⚠️ ATENÇÃO! Restam apenas " +
            quantidadeRestante + " tentativa(s)!";

        alerta.classList.add("alerta");
    }


    // Verificar se acabaram as tentativas

    if (tentativas >= limiteTentativas) {

        alerta.innerHTML = "🔒 Todas as tentativas foram utilizadas!";

        finalizarJogo(false);

        return;
    }


    // Limpar campo para próxima tentativa

    campoSenha.value = "";
    campoSenha.focus();
}


/* REINICIAR JOGO */

function reiniciarJogo() {

    tentativas = 0;

    numerosTentados = [];

    gerarSenha();

    campoSenha.value = "";
    campoSenha.disabled = false;

    mensagem.innerHTML = "Aguardando sua tentativa...";
    mensagem.className = "";

    alerta.innerHTML = "";
    alerta.classList.remove("alerta");

    atualizarContador();

    imagemCofre.src = "img/cofre-fechado.png";
    imagemCofre.alt = "Cofre fechado";

    imagemCofre.classList.remove("aberto");

    statusCofre.innerHTML = "COFRE BLOQUEADO";
    statusCofre.classList.remove("desbloqueado");

    botaoTentar.disabled = false;

    tituloFinal.style.color = "";

    overview.hidden = true;

    campoSenha.focus();
}


/* INICIAR O JOGO */

formulario.addEventListener("submit", verificarSenha);

gerarSenha();

atualizarContador();
