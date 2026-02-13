//criando nossa primeira classe
class Pessoa{
    //Atributos
    nome;
    idade;
}

//criando um novo objeto(instância)
const pessoa1 = new Pessoa();
console.log(pessoa1);

//aplicando valores aos atributos
pessoa1.nome = "Carlos";
console.log(pessoa1);
console.log(pessoa1.nome)
pessoa1.idade = 30;
console.log(pessoa1);

//Criando a pessoa2
const pessoa2 = new Pessoa();
pessoa2.nome = "Ricardo";
pessoa2.idade = 37;
console.log(pessoa2)