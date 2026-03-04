const display = document.querySelector(".display");

const botoes = document.querySelectorAll(".botoes button");

let primeiroNumero = "";
let operador = "";


botoes.forEach((botao) => {
    botao.addEventListener("click", () => {

        if (botao.innerText === "C") {
            display.value = "0";
            return;
        }

        if (
    botao.innerText === "+" ||
    botao.innerText === "-" ||
    botao.innerText === "*" ||
    botao.innerText === "/"
) {
    primeiroNumero = display.value;
    operador = botao.innerText;
    display.value = "0";
    return;
}

if (botao.innerText === "=") {

    let segundoNumero = display.value;
    let resultado = 0;

    if (operador === "+") {
        resultado = Number(primeiroNumero) + Number(segundoNumero);
    }

    if (operador === "-") {
        resultado = Number(primeiroNumero) - Number(segundoNumero);
    }

    if (operador === "*") {
        resultado = Number(primeiroNumero) * Number(segundoNumero);
    }

    if (operador === "/") {
        resultado = Number(primeiroNumero) / Number(segundoNumero);
    }

    display.value = resultado;
    return;
}
        if (display.value === "0") {
            display.value = botao.innerText;
        } else {
            display.value += botao.innerText;
        }

    });
});
