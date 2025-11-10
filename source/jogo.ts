import { Jogador } from "./jogador";
import { Tabuleiro } from "./tabuleiro";

export class Jogo {
    private tabuleiro: Tabuleiro;
    private jogador1: Jogador;
    private jogador2: Jogador;
    private jogadorAtual: Jogador;

    constructor(jogador1: Jogador, jogador2: Jogador) {
        this.tabuleiro = new Tabuleiro();
        this.jogador1 = jogador1;
        this.jogador2 = jogador2;
        this.jogadorAtual = this.jogador1;
    }

    public getJogadorAtual(): Jogador {
        return this.jogadorAtual;
    }

    verificarVitoriaEmpateContinua(): Jogador | 'empate' | 'continua' {
        let vv: Jogador | null = null;
        //verificar linha 01
        vv = this.auxVerificaVitoria(this.tabuleiro.pegarSimbolo(1, 1), this.tabuleiro.pegarSimbolo(1, 2), this.tabuleiro.pegarSimbolo(1, 3));
        if (vv != null) {
            return vv;
        }

        //verificar linha 02
        vv = this.auxVerificaVitoria(this.tabuleiro.pegarSimbolo(2, 1), this.tabuleiro.pegarSimbolo(2, 2), this.tabuleiro.pegarSimbolo(2, 3));
        if (vv != null) {
            return vv;
        }

        //verificar linha 03
        vv = this.auxVerificaVitoria(this.tabuleiro.pegarSimbolo(3, 1), this.tabuleiro.pegarSimbolo(3, 2), this.tabuleiro.pegarSimbolo(3, 3));
        if (vv != null) {
            return vv;
        }

        //verificar coluna 01
        vv = this.auxVerificaVitoria(this.tabuleiro.pegarSimbolo(1, 1), this.tabuleiro.pegarSimbolo(2, 1), this.tabuleiro.pegarSimbolo(3, 1));
        if (vv != null) {
            return vv;
        }

        //verificar coluna 02
        vv = this.auxVerificaVitoria(this.tabuleiro.pegarSimbolo(1, 2), this.tabuleiro.pegarSimbolo(2, 2), this.tabuleiro.pegarSimbolo(3, 2));
        if (vv != null) {
            return vv;
        }

        //verificar coluna 03
        vv = this.auxVerificaVitoria(this.tabuleiro.pegarSimbolo(1, 3), this.tabuleiro.pegarSimbolo(2, 3), this.tabuleiro.pegarSimbolo(3, 3));
        if (vv != null) {
            return vv;
        }

        //verificar diagonal 01
        vv = this.auxVerificaVitoria(this.tabuleiro.pegarSimbolo(1, 1), this.tabuleiro.pegarSimbolo(2, 2), this.tabuleiro.pegarSimbolo(3, 3));
        if (vv != null) {
            return vv;
        }

        //verificar diagonal 02
        vv = this.auxVerificaVitoria(this.tabuleiro.pegarSimbolo(1, 3), this.tabuleiro.pegarSimbolo(2, 2), this.tabuleiro.pegarSimbolo(3, 1));
        if (vv != null) {
            return vv;
        }

        //verificar empate
        if (this.verificarEmpate()) {
            return 'empate';
        }


        return 'continua';
    }

    private verificarEmpate(): boolean {
        for (let i = 1; i <= 3; i++) {
            for (let j = 1; j <= 3; j++) {
                if (this.tabuleiro.pegarSimbolo(i, j) == undefined) {
                    return false;
                }
            }
        }
        return true;
    }

    private auxVerificaVitoria(s1: string | undefined, s2: string | undefined, s3: string | undefined): Jogador | null {
        if (s1 != undefined && s1 == s2 && s2 == s3) {
            if (this.jogador1.getSimbolo() == s1) {
                return this.jogador1;
            } else {
                return this.jogador2;
            }
        }
        return null;
    }

    fazerJogada(linha: number, coluna: number): boolean {
        if (!this.verificarSeJogadaValida(linha, coluna)) {
            return false;
        }
        this.tabuleiro.marcar(linha, coluna, this.jogadorAtual.getSimbolo());
        this.interfaceGrafica();
        this.alternarJogador();
        return true;
    }



    private verificarSeJogadaValida(linha: number, coluna: number): boolean {
        if (linha < 1 || linha > 3 || coluna < 1 || coluna > 3) {
            return false;
        }
        if (linha % 1 != 0 || coluna % 1 != 0) {
            return false;
        }
        if (this.tabuleiro.pegarSimbolo(linha, coluna) != undefined) {
            return false;
        }
        return true;
    }

    private alternarJogador() {
        if (this.jogadorAtual == this.jogador1) {
            this.jogadorAtual = this.jogador2;
        } else {
            this.jogadorAtual = this.jogador1;
        }
    }

    private interfaceGrafica(): void {
        let tabuleiroAtual: Array<string | undefined> = this.tabuleiro.getPosicoes();
        let board: Array<string | undefined> = [];

        for (let i: number = 0; i < 9; i++) {
            if (tabuleiroAtual[i] === undefined) {
                board[i] = '___';
            }
            else {
                board[i] = tabuleiroAtual[i]
            };
        }
        return alert(`
     ${board[0]}  | ${board[1]} | ${board[2]}
     ---+---+---
     ${board[3]} | ${board[4]} | ${board[5]}
     ---+---+---
     ${board[6]} | ${board[7]} | ${board[8]}
     `)
    }


}