/// <reference types="cypress" />

// O site abre no idioma do navegador. Os testes fixam o idioma para não depender da máquina.
const abrir = (idioma) =>
  cy.visit("/", {
    onBeforeLoad(win) {
      Object.defineProperty(win.navigator, "language", { value: idioma });
    },
  });

const TELAS = [
  { nome: "celular", largura: 375, altura: 667 },
  { nome: "computador", largura: 1280, altura: 800 },
];

describe("Idioma", () => {
  it("abre em português para quem usa o navegador em português", () => {
    abrir("pt-BR");
    cy.get("html").should("have.attr", "lang", "pt-BR");
    cy.contains("h2", "A tela disse que deu certo").should("be.visible");
  });

  it("abre em inglês para os outros idiomas", () => {
    abrir("es-ES");
    cy.get("html").should("have.attr", "lang", "en");
    cy.contains("h2", "The screen said it worked").should("be.visible");
  });

  it("troca o idioma no botão e lembra a escolha ao recarregar", () => {
    abrir("pt-BR");
    cy.get("#en").click().should("have.attr", "aria-pressed", "true");
    cy.get("#pt").should("have.attr", "aria-pressed", "false");
    cy.title().should("eq", "Pedro Macedo, Junior QA");
    cy.reload();
    cy.get("html").should("have.attr", "lang", "en");
  });

  it("todo texto em português tem um par em inglês", () => {
    abrir("pt-BR");
    cy.get('body [lang="pt-BR"]').each((el) => {
      const par = el[0].nextElementSibling;
      expect(par?.lang, el.text().trim()).to.equal("en");
      expect(par.textContent.trim()).to.not.equal("");
    });
  });
});

describe("Conteúdo", () => {
  beforeEach(() => abrir("pt-BR"));

  it("os links do menu levam a seções que existem", () => {
    cy.get("nav a").should("have.length", 4).each((link) => {
      cy.get(link.attr("href")).should("exist");
    });
  });

  it("o BUG-001 começa aberto e o BUG-002 abre com um clique", () => {
    cy.get("#bug-001").should("have.attr", "open");
    cy.get("#bug-002").should("not.have.attr", "open");
    cy.get("#bug-002 summary").click();
    cy.get("#bug-002 dl").should("be.visible");
  });

  it("os links de projeto e de contato apontam para o Pedro", () => {
    cy.get("#projetos h3 a").should("have.length", 4).each((link) => {
      expect(link.attr("href")).to.match(/^https:\/\/github\.com\/pepemacedo\//);
    });
    cy.get("footer a").should("have.attr", "href", "https://www.linkedin.com/in/pedromacedo0");
  });

  it("a foto carrega", () => {
    cy.get("header img").should((img) => {
      expect(img[0].naturalWidth).to.be.greaterThan(0);
    });
  });
});

describe("Telas e acessibilidade", () => {
  TELAS.forEach(({ nome, largura, altura }) => {
    it(`no ${nome}, não tem rolagem lateral nem problema de acessibilidade no axe`, () => {
      cy.viewport(largura, altura);
      abrir("pt-BR");
      cy.get("h1").should("be.visible");
      cy.document().then((doc) => {
        expect(doc.documentElement.scrollWidth).to.be.at.most(largura);
      });
      // O axe não calcula contraste através do vidro (backdrop-filter). Isso foi conferido à parte.
      cy.readFile("node_modules/axe-core/axe.min.js").then((codigo) => {
        cy.window()
          .then((win) => {
            win.eval(codigo);
            return win.axe.run(win.document, { resultTypes: ["violations"] });
          })
          .then(({ violations }) => {
            expect(violations.map((v) => `${v.id}: ${v.nodes[0].target}`)).to.deep.equal([]);
          });
      });
    });
  });

  // Regressão: em janelas baixas, o fim do painel ficava cortado, com o idioma e os contatos fora da tela.
  [
    [1000, 660],
    [1280, 720],
    [1366, 768],
    [1920, 1080],
  ].forEach(([largura, altura]) => {
    it(`em ${largura}x${altura}, o painel do perfil cabe inteiro na janela`, () => {
      cy.viewport(largura, altura);
      abrir("pt-BR");
      cy.get(".perfil").then((painel) => {
        const fim = painel[0].getBoundingClientRect().bottom;
        expect(fim).to.be.at.most(altura);
        painel.find(".pe a, .pe button").each((_, el) => {
          expect(el.getBoundingClientRect().bottom, el.textContent).to.be.at.most(fim);
        });
      });
    });
  });
});
