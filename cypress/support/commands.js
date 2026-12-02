import LoginPage from '../pages/LoginPage'
import InventoryPage from '../pages/InventoryPage'

/**
 * Faz login pela interface e guarda a sessão com cy.session():
 * o login real acontece uma vez e os próximos testes reaproveitam o cookie.
 * Cada teste continua independente (carrinho e página são limpos entre testes).
 */
Cypress.Commands.add('login', (username, password) => {
  cy.session(
    [username, password],
    () => {
      LoginPage.visit()
      LoginPage.login(username, password)
      InventoryPage.shouldBeLoaded()
    },
    {
      validate() {
        cy.getCookie('session-username').should('exist')
      },
    },
  )
})

/** Login com o usuário válido da fixture e abertura da página de produtos. */
Cypress.Commands.add('loginAsStandardUser', () => {
  cy.fixture('test_data').then(({ users }) => {
    cy.login(users.valid.username, users.valid.password)
  })
  InventoryPage.visit()
})
