// Função acionada pelo botão "Comprar"
function comprar() {
    let tipo = document.getElementById('tipo-ingresso');
    let qtd = parseInt(document.getElementById('qtd').value);

    // Verificar se a quantidade é um número positivo
    if (isNaN(qtd) || qtd <= 0) {
        alert('Por favor, insira uma quantidade válida.')
        return;
    }

    // Verifica o tipo de ingresso selecionado e chama a função correspondente
    if (tipo.value === 'pista') {
        comprarPista(qtd);
    } else if (tipo.value === 'superior') {
        comprarSuperior(qtd);
    } else {
        comprarInferior(qtd);
    }
}

// Função responsável pela compra de ingressos do tipo pista
function comprarPista(qtd) {
    let qtdPista = parseInt(document.getElementById('qtd-pista').textContent);

    // Verifica se a quantidade solicitada é maior que a disponível
    if (qtd > qtdPista) {
        alert('Quantidade indisponível para o tipo pista.');
    } else {
        // Decrementa a quantidade disponível e atualiza o valor exibido
        qtdPista -= qtd;
        document.getElementById('qtd-pista').textContent = qtdPista;
        alert('Compra realizada com sucesso!');
    }
}

// Função responsável pela compra de ingressos do tipo superior
function comprarSuperior(qtd) {
    let qtdSuperior = parseInt(document.getElementById('qtd-superior').textContent);

    // Verifica se a quantidade solicitada é maior que a disponível
    if (qtd > qtdSuperior) {
        alert('Quantidade indisponível para o tipo superior.');
    } else {
        // Decrementa a quantidade disponível e atualiza o valor exibido
        qtdSuperior -= qtd;
        document.getElementById('qtd-superior').textContent = qtdSuperior;
        alert('Compra realizada com sucesso!');
    }
}

// Função responsável pela compra de ingressos do tipo inferior
function comprarInferior(qtd) {
    let qtdInferior = parseInt(document.getElementById('qtd-inferior').textContent);

    // Verifica se a quantidade solicitada é maior que a disponível
    if (qtd > qtdInferior) {
        alert('Quantidade indisponível para o tipo inferior.');
    } else {
        // Decrementa a quantidade disponível e atualiza o valor exibido
        qtdInferior -= qtd;
        document.getElementById('qtd-inferior').textContent = qtdInferior;
        alert('Compra realizada com sucesso!');
    }
}

// // ===============================================================================
// // Crie uma função que aceite uma string como parâmetro, utilize a função parseInt 
// // para converter essa string em um número inteiro e retorne o resultado.
// // ===============================================================================

// function converterParaInteiro(valorString) {
//     return parseInt(valorString);
// }

// let valorString = '42';
// let valorInteiro = converterParaInteiro(valorString);
// console.log(valorInteiro) // Saída esperada: 42

// // ========================================================================================
// // Escreva um programa de calculadora simples com funções separadas para adição, subtração, 
// // multiplicação e divisão. Utilize um bloco condicional para determinar qual função 
// // executar com base em uma variável que representa a operação desejada.
// // ========================================================================================

// // Função que realiza a adição
// function adição(a, b) {
//     return a + b;
// }

// // Função que realiza a subtração
// function subtração(a, b) {
//     return a - b;
// }

// // Função que realiza a multiplicação
// function multiplicação(a, b) {
//     return a * b;
// }

// // Função que realiza a divisão
// function divisão(a, b) {
//     // Se o valor de b for diferente de 0, realiza a divisão
//     if (b !== 0) {
//         return a / b;
//         // Se b for zero, retorna uma mensagem de erro
//     } else {
//         return "Erro: divisão por zero.";
//     }
// }

// // Função da calculadora
// function calculadora(operação, a, b) {
//     // O switch evita vários if/else e compara o valor da operação
//     switch (operação) {
//         // Cada case representa um bloco de código para uma operação
//         case 'soma':
//             return adição(a, b);
//         case 'subtração':
//             return subtração(a, b);
//         case 'multiplicação':
//             return multiplicação(a, b);
//         case 'divisão':
//             return divisão(a, b);
//             // Se a operação não for nenhuma das anteriores, retorna uma mensagem
//         default:
//             return "Operação inválida.";
//     }
// }

// // A variável resultado recebe o retorno da função calculadora
// let resultado = calculadora('soma', 5, 3);
// console.log(resultado); // Saída esperada: 8

// // ===================================================================
// // Implemente uma função que aceite um número como parâmetro e utilize 
// // um bloco condicional para determinar se o número é par ou ímpar.
// // ===================================================================

// function verificarParOuImpar(numero) {
//     // O operador % calcula o resto da divisão de 'numero' por 2
//     // Se o resultado for 0, o número é par; caso contrário, é ímpar
//     if (numero % 2 === 0) {
//         return "Par";
//     } else {
//         return "Ímpar";
//     }
// }

// let numero = 7;
// let resultadoParOuImpar = verificarParOuImpar(numero);
// console.log(resultadoParOuImpar); // Saída esperada: Ímpar

// // ========================================================================================================
// // Crie uma função que converta a temperatura de Celsius para Fahrenheit e vice-versa. Utilize uma variável 
// // para indicar a escala desejada e um bloco condicional para determinar qual conversão realizar.
// // ========================================================================================================

// // Função que converte temperaturas entre Celsius e Fahrenheit
// function converterTemperatura(valor, escala) {
//     // O .toLowerCase() transforma a string em letras minúsculas, para evitar problemas de maiúsculas/minúsculas
//     if (escala.toLowerCase() === 'celsius') {
//         // Se a escala for Celsius, converte para Fahrenheit usando a fórmula: F = (C * 9/5) + 32
//         return (valor * 9 / 5) + 32; // Celsius para Fahrenheit
//     } else if (escala.toLowerCase() === 'fahrenheit') {
//         // Se a escala for Fahrenheit, converte para Celsius usando a fórmula: C = (F - 32) * 5/9
//         return (valor - 32) * 5 / 9; // Fahrenheit para Celsius
//     } else {
//         // Se a escala não for 'celsius' nem 'fahrenheit', retorna uma mensagem de erro
//         return "Escala inválida";
//     }
// }

// // Valor em Celsius que queremos converter
// let temperaturaCelsius = 25;

// // Chama a função para converter o valor de Celsius para Fahrenheit
// let temperaturaFahrenheit = converterTemperatura(temperaturaCelsius, 'celsius');

// // Mostra o resultado no console
// console.log(temperaturaFahrenheit); // Saída esperada: 77