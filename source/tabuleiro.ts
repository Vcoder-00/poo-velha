export class Tabuleiro {
    private posicoes: Array<string | undefined>;

    constructor() {
        this.posicoes = [];
        for (let i = 0; i < 9; i++) {
            this.posicoes.push(undefined);
        }
    }

    /**
     * Marca um símbolo no tabuleiro
     * @param linha a linha da jogada (1,2 ou 3)
     * @param coluna a coluna da jogada (1,2 ou 3)
     * @param simbolo o simbolo que será marcado no tabuleiro
     */
    public marcar(linha: number, coluna: number, simbolo: string) {
        let posicao = (linha - 1) * 3 + (coluna - 1);
        this.posicoes[posicao] = simbolo;
    }

    /**
     * Retorna o símbolo na posição do tabuleiro
     * @param linha a linha da jogada (1,2 ou 3)
     * @param coluna a coluna da jogada (1,2 ou 3)
     * @returns o símbolo na posição do tabuleiro
     */
    public pegarSimbolo(linha: number, coluna: number): string | undefined {
        let posicao = (linha - 1) * 3 + (coluna - 1);
        return this.posicoes[posicao];
    }

    public getPosicoes() {
        return this.posicoes;
    }

}