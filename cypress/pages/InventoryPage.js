import { toSlug, toMoney, texts } from '../support/helpers'

/** Page Object da listagem de produtos (inventário). */
class InventoryPage {
  elements = {
    title: () => cy.get('[data-test="title"]'),
    names: () => cy.get('[data-test="inventory-item-name"]'),
    prices: () => cy.get('[data-test="inventory-item-price"]'),
    sort: () => cy.get('[data-test="product-sort-container"]'),
    cartBadge: () => cy.get('[data-test="shopping-cart-badge"]'),
    cartLink: () => cy.get('[data-test="shopping-cart-link"]'),
    addButton: (product) => cy.get(`[data-test="add-to-cart-${toSlug(product)}"]`),
    removeButton: (product) => cy.get(`[data-test="remove-${toSlug(product)}"]`),
  }

  visit() {
    cy.visit('/inventory.html', { failOnStatusCode: false })
  }

  shouldBeLoaded() {
    cy.location('pathname').should('eq', '/inventory.html')
    this.elements.title().should('have.text', 'Products')
  }

  addProducts(...products) {
    products.forEach((product) => this.elements.addButton(product).click())
  }

  removeProduct(product) {
    this.elements.removeButton(product).click()
  }

  /** Quantidade 0 significa que o contador some da tela. */
  cartCountShouldBe(quantity) {
    if (quantity === 0) {
      this.elements.cartBadge().should('not.exist')
    } else {
      this.elements.cartBadge().should('have.text', String(quantity))
    }
  }

  sortBy(option) {
    this.elements.sort().select(option)
  }

  /** Entrega a lista de nomes para o callback (padrão Cypress, assíncrono). */
  getNames() {
    return this.elements.names().then(texts)
  }

  getPrices() {
    return this.elements.prices().then(($els) => texts($els).map(toMoney))
  }

  goToCart() {
    this.elements.cartLink().click()
  }
}

export default new InventoryPage()
