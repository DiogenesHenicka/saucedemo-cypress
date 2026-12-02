# Automação de Testes E2E — SauceDemo com Cypress

![CI](https://github.com/DiogenesHenicka/saucedemo-cypress/actions/workflows/tests.yml/badge.svg)

Projeto de portfólio de **QA / automação de testes de UI** contra o site de demonstração
[saucedemo.com](https://www.saucedemo.com), usando **Cypress 16 + JavaScript**.

Os mesmos cenários também estão automatizados em:
- [saucedemo-playwright-pytest](https://github.com/DiogenesHenicka/saucedemo-playwright-pytest) — Playwright + pytest
- [saucedemo-robot-framework](https://github.com/DiogenesHenicka/saucedemo-robot-framework) — Robot Framework + SeleniumLibrary

## 🎯 Objetivo

- **Page Object** com uma classe por tela (`cypress/pages/`)
- **Seletores estáveis**: somente atributos `data-test` do site
- **Sem `cy.wait(ms)`**: as asserções do Cypress tentam de novo sozinhas até o elemento ficar pronto
- **Login com `cy.session()`**: o login pela tela é feito uma vez e a sessão é reaproveitada, sem perder o isolamento entre testes
- **Data-driven**: listas de dados geram um `it()` independente por caso
- **Massa de teste em fixture** (`cypress/fixtures/test_data.json`)
- **Tags** `@smoke` e `@regression` com [`@cypress/grep`](https://www.npmjs.com/package/@cypress/grep)
- **Relatório HTML** (mochawesome) com print embutido em caso de falha
- **CI** com GitHub Actions publicando o relatório como artefato

## 🧰 Tecnologias

| Ferramenta | Uso |
|---|---|
| Node.js 22+ | Base do Cypress |
| Cypress 16 | Runner, comandos e asserções (navegador Electron em modo headless) |
| @cypress/grep | Filtro de testes por tag |
| cypress-mochawesome-reporter | Relatório HTML com gráficos e prints |
| GitHub Actions | Integração contínua |

## 🚀 Como instalar e rodar localmente

```bash
# 1. Instalar dependências (baixa também o Cypress)
npm install

# 2. Rodar todos os testes (headless)
npm test
```

Abra `cypress/reports/index.html` para ver o relatório.

Opções úteis:

```bash
npm run cy:open                                  # interface gráfica do Cypress (passo a passo visual)
npm run test:headed                              # ver o Chrome executando
npx cypress run --spec cypress/e2e/login.cy.js   # apenas um arquivo
npx cypress run --expose grep="checkout"         # filtrar pelo nome do teste
```

## 🏷️ Rodando por tag

```bash
npm run test:smoke
npm run test:regression
npx cypress run --expose grepTags="@regression+-@smoke"   # regressão sem os smoke
```

No GitHub Actions também dá para disparar manualmente (**Run workflow**) informando a tag.

## 📁 Estrutura do projeto

```
├── .github/workflows/tests.yml   # pipeline de CI
├── cypress.config.js             # baseUrl, relatório, plugin de tags
├── package.json
└── cypress/
    ├── e2e/                      # testes
    │   ├── login.cy.js
    │   ├── inventory.cy.js
    │   ├── cart.cy.js
    │   └── checkout.cy.js
    ├── fixtures/
    │   └── test_data.json        # usuário válido, cliente e lista de produtos
    ├── pages/                    # Page Objects
    │   ├── LoginPage.js
    │   ├── InventoryPage.js
    │   ├── CartPage.js
    │   └── CheckoutPage.js
    └── support/
        ├── e2e.js                # registra relatório e tags
        ├── commands.js           # cy.login() com cy.session()
        └── helpers.js            # slug, valores monetários, ordenação
```

## ✅ Cenários cobertos

**Login** (`login.cy.js`)
- Login válido redireciona para produtos `@smoke`
- Mensagens de erro: usuário bloqueado, senha inválida, usuário inexistente, campos vazios, senha vazia

**Inventário** (`inventory.cy.js`)
- Adicionar produto atualiza o contador e mostra "Remove" `@smoke`
- Contador com 1, 3 e 6 produtos
- Remover produtos decrementa o contador até sumir
- Ordenação por nome (A-Z / Z-A) e por preço (crescente / decrescente)

**Carrinho** (`cart.cy.js`)
- Carrinho contém exatamente os itens adicionados (1, 3 e todos) `@smoke`
- Remoção de item no carrinho
- "Continue Shopping" mantém os itens

**Checkout** (`checkout.cy.js`)
- Fluxo completo até "Thank you for your order!" `@smoke`
- Campos obrigatórios vazios: nome, sobrenome, CEP e todos
- Subtotal = soma dos itens **e** Total = Subtotal + Imposto (1, 3 e todos os itens)

**Total: 28 testes** — 6 com a tag `@smoke`.

## 🔍 Cypress x Playwright x Selenium: o que muda

| | Cypress | Playwright | Selenium (Robot) |
|---|---|---|---|
| Onde roda | Dentro do navegador, junto com o site | Fora, controlando o navegador | Fora, via WebDriver |
| Espera | Asserções repetem sozinhas | Ações esperam sozinhas | `Wait Until ...` explícito |
| Estilo | Comandos encadeados e assíncronos (`.then`) | `async/await` ou síncrono | Keywords |
| Login reaproveitável | `cy.session()` | `storage_state` | — |

No Cypress os comandos entram numa fila e são executados depois; por isso valores lidos da tela
(como preços e nomes) são tratados dentro de `.then()`, e não com variáveis comuns.
