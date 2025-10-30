# Jogo da Velha – POO com TypeScript

Este projeto tem finalidades educacionais e foi usado para demonstrar a modelagem e a implementação básica de um jogo da velha (tic‑tac‑toe) orientado a objetos com TypeScript. O foco está em separar responsabilidades em classes, manter regras de negócio no domínio e usar o mínimo necessário de UI para interação.

## Sumário
- Objetivo
- Requisitos
- Instalação e execução
- Como jogar
- Estrutura do projeto
- Conceitos e classes
- Build para produção
- Melhorias sugeridas
- Licença

## Objetivo
Mostrar, de forma simples e didática, como organizar um jogo da velha usando princípios de orientação a objetos em TypeScript, com bundling via Parcel.

## Requisitos
- Node.js (recomendado `>= 18`)
- npm (vem junto com o Node.js)

Dependências principais:
- `parcel@^2.16.0`
- `typescript@^5.9.3`

## Instalação e execução
```bash
# instale as dependências
npm install

# rode o servidor de desenvolvimento
npm run start
```
O Parcel inicia um servidor local (por padrão em `http://localhost:1234`). Ao abrir a página, o jogo interage via `prompt`/`alert` no navegador.

## Como jogar
1. Informe os nomes dos dois jogadores quando solicitado.
2. Em cada turno, o jogo pede a "linha" e a "coluna" da jogada (valores `1`, `2` ou `3`).
3. Se a jogada for inválida (fora do tabuleiro, não inteira ou posição ocupada), você será avisado e deverá informar novamente.
4. O jogo alterna os jogadores automaticamente e verifica vitória, empate ou continuação a cada jogada.

## Estrutura do projeto
```
poo-velha/
├── source/
│   ├── index.html      # ponto de entrada do Parcel
│   ├── index.ts        # inicializa a UI e o jogo
│   ├── jogador.ts      # classe Jogador (nome, símbolo)
│   ├── jogo.ts         # regras do jogo, turno, validação e vitória/empate
│   ├── tabuleiro.ts    # representa o tabuleiro 3x3 e posições
│   └── ui.ts           # interação simples via prompt/alert
├── dist/               # saída gerada pelo build
├── package.json        # scripts e dependências
└── tsconfig.json       # configuração do TypeScript
```

## Conceitos e classes
- `Jogador`: mantém `nome` e `simbolo` (`'x'` ou `'o'`).
- `Tabuleiro`: armazena as 9 posições (`string | undefined`), expõe `marcar` e `pegarSimbolo` com base em linha e coluna.
- `Jogo`: coordena o fluxo. Valida jogadas, alterna turno, verifica vitória nas linhas/colunas/diagonais e detecta empate.
- `UI`: interface mínima para coletar entradas com `prompt` e informar resultados com `alert`.

Configuração TypeScript (`tsconfig.json`):
- `target`: `es6`
- `module`: `es6`
- `strict`: `true`
- `esModuleInterop`: `true`
- `outDir`: `./dist`

## Build para produção
Este projeto usa apenas o script de desenvolvimento (`npm run start`). Para gerar build de produção com Parcel, utilize o comando abaixo:
```bash
# gera arquivos otimizados em dist/
npx parcel build source/index.html
```
Os artefatos finais serão gerados em `dist/`.

## Melhorias sugeridas
- Substituir `prompt/alert` por uma UI em HTML/CSS com um grid 3x3.
- Exibir o estado do tabuleiro a cada jogada.
- Adicionar placar e reinício de partida.
- Criar testes unitários para regras de vitória e validação de jogada.
- Persistir nomes e resultados dos jogadores no `localStorage`.

## Licença
Este projeto está sob a licença `ISC` conforme `package.json`.