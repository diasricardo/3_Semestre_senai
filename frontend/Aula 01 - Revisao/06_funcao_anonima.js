// funçaõ nomeada

function saudacao(nome){
    console.log(`Bom dia, ${nome}`);
}
saudacao("Ricardo");
// função anonima
const saudacao2 = function(nome){
    console.log(`Bom dia ${nome}`);
}

saudacao2('Ricardo');


// função nomeada soma

const soma = function(n1, n2){
    return n1 + n2;
}