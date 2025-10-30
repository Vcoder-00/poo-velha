export class Jogador{
    private nome: string;
    private simbolo: string;

    constructor(nome: string, simbolo: string){
        this.nome = nome;
        this.simbolo = simbolo;
    }

    public getSimbolo():string{
        return this.simbolo;
    }

    public getNome():string{
        return this.nome;
    }

}