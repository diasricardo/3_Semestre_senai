class Bruxo{
    nome;
    idade;
    feitico;
    casa;
    nivelMagia;
    #nivelEnergia = 100;

    constructor(nome, idade, feitico, casa, nivelMagia, nivelEnergia)
    {
        this.nome = nome;
        this.idade = idade;
        this.feitico = feitico;
        this.casa = casa;
        this.nivelMagia = nivelMagia;
        this.#nivelEnergia = nivelEnergia;
    }

    verEnergia(){
        return this.#nivelEnergia;
    }

    recarregarEnergia(){
        this.#nivelEnergia += 10;
    }

    lancarFeitico(){
        this.#nivelEnergia -= 10;
    }
}

const bruxo1 = new Bruxo("Harry",17,"Expeliarmus","Grifinória",1,100);
console.log(bruxo1.verEnergia());
bruxo1.lancarFeitico();
console.log(bruxo1.verEnergia());
bruxo1.recarregarEnergia();
console.log(bruxo1.verEnergia());
