// global - podemos usar essa variável em qualquer parte do código

let idade = 35;

// local - variáveis ficam reservadas somente em funções onde foram criadas, ou seja, só podem ser usadas dentro dessas funções

function mostrarInfo() {
    let nome = "Francisco"; // variável local - só existe dentro da função
    
    console.log(nome, idade); // acessa 'nome' local e 'idade' global


    // bloco - tudo dentro das chaves {} é um bloco, e variáveis declaradas com 'let' ou 'const' dentro de um bloco só existem dentro desse bloco

    if (idade > 30) {
        let podeDirigir = true; // variável local ao bloco 'if'
        // console.log("Você é um adulto.");
        //console.log("Pode dirigir:", podeDirigir);
    } else {
        // console.log("Você é um jovem.");
    }

}


mostrarInfo();