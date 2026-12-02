import InventoryPage from '../pages/InventoryPage'
import CartPage from '../pages/CartPage'

describe('Carrinho', () => {
  let products

  before(() => {
    cy.fixture('test_data').then((data) => {
      products = data.products
    })
  })

  beforeEach(() => {
    cy.loginAsStandardUser()
  })

  ;[1, 3, 6].forEach((quantity) => {
    it(`carrinho contém exatamente ${quantity} item(ns) adicionado(s)`, { tags: ['@smoke', '@regression'] }, () => {
      const chosen = products.slice(0, quantity)
      InventoryPage.addProducts(...chosen)
      InventoryPage.goToCart()
      CartPage.shouldBeLoaded()
      CartPage.shouldContainExactly(chosen)
    })
  })

  it('remover item no carrinho', { tags: '@regression' }, () => {
    InventoryPage.addProducts(products[0], products[1])
    InventoryPage.goToCart()
    CartPage.removeProduct(products[0])
    CartPage.shouldContainExactly([products[1]])
    InventoryPage.cartCountShouldBe(1)
    CartPage.removeProduct(products[1])
    CartPage.shouldBeEmpty()
    InventoryPage.cartCountShouldBe(0)
  })

  it('"Continue Shopping" mantém os itens', { tags: '@regression' }, () => {
    InventoryPage.addProducts(products[2])
    InventoryPage.goToCart()
    CartPage.continueShopping()
    InventoryPage.shouldBeLoaded()
    InventoryPage.cartCountShouldBe(1)
  })
})
