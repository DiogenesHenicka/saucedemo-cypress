import { toMoney, texts } from '../support/helpers'

/** Page Object do checkout: dados do cliente, resumo e confirmação. */
class CheckoutPage {
  elements = {
    firstName: () => cy.get('[data-test="firstName"]'),
    lastName: () => cy.get('[data-test="lastName"]'),
    postalCode: () => cy.get('[data-test="postalCode"]'),
    continue: () => cy.get('[data-test="continue"]'),
    error: () => cy.get('[data-test="error"]'),
    prices: () => cy.get('[data-test="inventory-item-price"]'),
    subtotal: () => cy.get('[data-test="subtotal-label"]'),
    tax: () => cy.get('[data-test="tax-label"]'),
    total: () => cy.get('[data-test="total-label"]'),
    finish: () => cy.get('[data-test="finish"]'),
    completeHeader: () => cy.get('[data-test="complete-header"]'),
  }

  fillCustomer({ firstName, lastName, postalCode }) {
    if (firstName) this.elements.firstName().type(firstName)
    if (lastName) this.elements.lastName().type(lastName)
    if (postalCode) this.elements.postalCode().type(postalCode)
    this.elements.continue().click()
  }

  shouldShowError(message) {
    this.elements.error().should('be.visible').and('have.text', message)
  }

  overviewShouldBeLoaded() {
    cy.location('pathname').should('eq', '/checkout-step-two.html')
    this.elements.total().should('be.visible')
  }

  /** Subtotal = soma dos itens e Total = Subtotal + Imposto (centavos evitam erro de ponto flutuante). */
  totalsShouldBeConsistent() {
    const cents = (value) => Math.round(value * 100)
    this.elements.prices().then(($els) => {
      const itemsSum = texts($els).map(toMoney).reduce((acc, p) => acc + cents(p), 0)
      this.elements.subtotal().invoke('text').then((subtotalText) => {
        const subtotal = cents(toMoney(subtotalText))
        expect(subtotal, 'subtotal = soma dos itens').to.eq(itemsSum)
        this.elements.tax().invoke('text').then((taxText) => {
          const tax = cents(toMoney(taxText))
          this.elements.total().invoke('text').then((totalText) => {
            expect(cents(toMoney(totalText)), 'total = subtotal + imposto').to.eq(subtotal + tax)
          })
        })
      })
    })
  }

  finish() {
    this.elements.finish().click()
  }

  orderShouldBeComplete() {
    cy.location('pathname').should('eq', '/checkout-complete.html')
    this.elements.completeHeader().should('have.text', 'Thank you for your order!')
  }
}

export default new CheckoutPage()
