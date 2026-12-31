# pepemacedo.github.io

[![Testes](https://github.com/pepemacedo/pepemacedo.github.io/actions/workflows/testes.yml/badge.svg)](https://github.com/pepemacedo/pepemacedo.github.io/actions/workflows/testes.yml)

Meu portfólio de QA, em português e inglês: **https://pepemacedo.github.io**

HTML, CSS e JavaScript, sem framework e sem etapa de build.

## Rodar

```bash
npm install
npm run site     # http://localhost:4173
npm test         # em outro terminal
```

## O que os testes conferem

Os testes ficam em `cypress/e2e/site.cy.js` e rodam no GitHub Actions a cada push na `main` e a cada pull request.

| Área | Verificação |
|---|---|
| Idioma | abre no idioma do navegador, troca no botão, lembra a escolha e todo texto tem as duas versões |
| Conteúdo | menu, bugs que abrem com um clique, links dos projetos e do contato, foto |
| Telas | sem rolagem lateral no celular e no computador |
| Acessibilidade | nenhum problema apontado pelo axe |

O axe não calcula contraste através do efeito de vidro. Por isso o contraste foi medido à parte, comparando a cor de cada texto com o fundo que aparece na tela.

## Créditos

Fontes [Atkinson Hyperlegible](https://www.brailleinstitute.org/freefont/) e [JetBrains Mono](https://www.jetbrains.com/lp/mono/). As licenças estão em `fontes/`.
