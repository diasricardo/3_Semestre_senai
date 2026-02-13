class Pessoa{
    nome;
    constructor(nome){
        this.nome = nome
    }

    apresentar(){
        return `Ola ${this.nome}`;
    }
}

class PessoaFisica extends Pessoa{
    cpf;
    constructor(nome, cpf){
        super(nome);
        this.cpf = cpf
    }
    apresentar(){
        return `Ola ${this.nome}, meu CPF: ${this.cpf}`;
    }
}

class PessoaJuridica extends Pessoa{
    cnpj;
    constructor(nome, cnpj){
        super(nome);
        this.cnpj = cnpj
    }
        apresentar(){
        return `Ola ${this.nome}, meu CNPJ: ${this.cnpj}`;
    }
}

const ana = new PessoaFisica("Ana","123.456.789-00");
console.log(ana.apresentar());

const sesi = new PessoaJuridica("SESI - Andradina", "12.345.678/0001-90")
console.log(sesi.apresentar());

const joao = new Pessoa("Joao");
console.log(joao.apresentar())