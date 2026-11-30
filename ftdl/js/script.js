
document.addEventListener("DOMContentLoaded", function () {

    console.log("Site de aniversário carregado!");

});

const botaoSurpresa = document.querySelector("#abrir-surpresa");
const envelope = document.querySelector("#envelope");
const instrucaoSurpresa = document.querySelector("#instrucao-surpresa");

if (botaoSurpresa && envelope) {

    botaoSurpresa.addEventListener("click", function () {

        envelope.classList.add("aberto");

        botaoSurpresa.textContent = "Surpresa aberta ♡";
        botaoSurpresa.disabled = true;

        if (instrucaoSurpresa) {
            instrucaoSurpresa.textContent =
                "Espero que você tenha gostado! ♡";
        }

    });

}
