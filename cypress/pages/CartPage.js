import { toSlug, texts } from '../support/helpers'

/** Page Object do carrinho de compras. */
class CartPage {
  elements = {
    title: () => cy.get('[data-test="title"]'),
    items: () => cy.get('[data-test="inventory-item"]'),
    names: () => cy.get('[data-test="inventory-item-name"]'),
    checkout: () => cy.get('[data-test="checkout"]'),
    continueShopping: () => cy.get('[data-test="continue-shopping"]'),
    removeButton: (product) => cy.get(`[data-test="remove-${toSlug(product)}"]`),
  }

  shouldBeLoaded() {
    cy.location('pathname').should('eq', '/cart.html')
    this.elements.title().should('have.text', 'Your Cart')
  }

  /** Valida quantidade e nomes, na ordem em que foram adicionados. */
  shouldContainExactly(products) {
    this.elements.names().should('have.length', products.length)
    this.elements.names().then(texts).should('deep.equal', products)
  }

  shouldBeEmpty() {
    this.elements.items().should('not.exist')
  }

  removeProduct(product) {
    this.elements.removeButton(product).click()
  }

  checkout() {
    this.elements.checkout().click()
  }

  continueShopping() {
    this.elements.continueShopping().click()
  }
}

export default new CartPage()
