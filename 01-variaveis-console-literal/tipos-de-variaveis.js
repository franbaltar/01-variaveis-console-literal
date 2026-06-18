// variáveis

// const - o valor da variável não pode ser alterado depois de atribuído

// const nome = "Francisco";
// nome = "João"; // Isso causará um erro, pois 'nome' é uma constante
// console.log(nome);

// let - o valor da variável pode ser alterado depois de atribuído
// não é possível redeclarar uma variável com 'let' no mesmo escopo

let nome = "Francisco";
nome = "Fulano"; // Isso é permitido, pois 'nome' é uma variável do tipo 'let'
console.log(nome);

// var - é possível redeclarar e reatribuir uma variável com 'var', mas isso pode levar a comportamentos inesperados devido ao escopo de função

// var name = "Francisco";

// console.log(name);


// qual usar? let ou var? Na maioria dos casos, é recomendado usar 'let' em vez de 'var' para evitar problemas relacionados ao escopo e à redeclaração de variáveis. 'const' deve ser usado quando você tem certeza de que o valor da variável não precisa ser alterado.