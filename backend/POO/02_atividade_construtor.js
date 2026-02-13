class Bruxo{
    constructor(nome, idade, feitico, casa, nivelMagia){
        this.nome = nome;
        this.idade = idade;
        this.feitico = feitico;
        this.casa = casa;
        this.nivelMagia = nivelMagia;
    }
}

const harry = new Bruxo("Harry", 17,"Expelliarmus", "Grifinoria", 1);
console.log(harry)