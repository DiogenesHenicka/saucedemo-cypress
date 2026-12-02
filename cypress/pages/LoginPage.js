/** Page Object da tela de login. Seletores: somente atributos data-test. */
class LoginPage {
  elements = {
    username: () => cy.get('[data-test="username"]'),
    password: () => cy.get('[data-test="password"]'),
    loginButton: () => cy.get('[data-test="login-button"]'),
    error: () => cy.get('[data-test="error"]'),
  }

  visit() {
    cy.visit('/')
  }

  login(username, password) {
    // type('') falha no Cypress; campos vazios são simplesmente não preenchidos
    if (username) this.elements.username().type(username)
    if (password) this.elements.password().type(password, { log: false })
    this.elements.loginButton().click()
  }

  shouldShowError(message) {
    this.elements.error().should('be.visible').and('have.text', message)
  }
}

export default new LoginPage()
