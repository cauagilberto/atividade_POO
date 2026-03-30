//Criar uma aplicação interativa que simule um parquímetro utilizando Programação Orientada a Objetos (POO) em JavaScript. O usuário informará um valor, e a aplicação calculará o tempo de permanência e o troco (se houver).
//R$ 1,00 = 30 minutos
//R$ 1,75 = 60 minutos
//R$ 3,00 = 120 minutos(tempo máximo permitido)
//calcular e exibir o tempo de permanência e o troco (se houver) para o usuário.
//exibir mensagens de erro para valores inválidos ou insuficientes.

class Parquimetro {
    constructor() {
        this.preco30min = 1.00;
        this.preco60min = 1.75;
        this.preco120min = 3.00;
    }
    
    calcularTempo() {

        const valor = parseFloat(document.getElementById('valor').value);

        if (valor < this.preco30min) {
            return document.getElementById('resultado').textContent = "Valor insuficiente. O valor mínimo é R$ 1,00 para 30 minutos.";
        }
        else if (valor < this.preco60min) {
            return document.getElementById('resultado').textContent = `Tempo de permanência: 30 minutos. Troco: R$ ${(valor - this.preco30min).toFixed(2)}`;
        }
        else if (valor < this.preco120min) {
            return document.getElementById('resultado').textContent = `Tempo de permanência: 60 minutos. Troco: R$ ${(valor - this.preco60min).toFixed(2)}`;
        }
        else {
            return document.getElementById('resultado').textContent = `Tempo de permanência: 120 minutos. Troco: R$ ${(valor - this.preco120min).toFixed(2)}`;
        }
    }

}


//intancias
const parquimetro = new Parquimetro();