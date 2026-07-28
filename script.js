class Paquimetro {

    constructor(valor) {
        this.valor = valor;
    }

    calcularTempo() {

        if (this.valor < 1.00) {
            return {
                sucesso: false,
                mensagem: "Valor insuficiente."
            };
        }

        let tempo;

        if (this.valor >= 3.00) {
            tempo = 120;
        }
        else if (this.valor >= 1.75) {
            tempo = 60;
        }
        else {
            tempo = 30;
        }

        return {
            sucesso: true,
            tempo: tempo
        };
    }

}

function calcular() {

    const valor = parseFloat(document.getElementById("valor").value);
    const resultado = document.getElementById("resultado");

    if (isNaN(valor)) {
        resultado.innerHTML = "Digite um valor válido.";
        return;
    }

    const paquimetro = new Paquimetro(valor);
    const retorno = paquimetro.calcularTempo();

    if (!retorno.sucesso) {
        resultado.innerHTML = retorno.mensagem;
        return;
    }

    resultado.innerHTML = `
        <p><strong>Tempo:</strong> ${retorno.tempo} minutos</p>
    `;
}