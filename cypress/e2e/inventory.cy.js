import InventoryPage from '../pages/InventoryPage'
import { sorted } from '../support/helpers'

describe('Inventário (listagem de produtos)', () => {
  let products

  before(() => {
    cy.fixture('test_data').then((data) => {
      products = data.products
    })
  })

  beforeEach(() => {
    cy.loginAsStandardUser()
  })

  it('adicionar produto atualiza o contador e mostra "Remove"', { tags: ['@smoke', '@regression'] }, () => {
    InventoryPage.addProducts(products[0])
    InventoryPage.cartCountShouldBe(1)
    InventoryPage.elements.removeButton(products[0]).should('be.visible')
  })

  ;[1, 3, 6].forEach((quantity) => {
    it(`contador com ${quantity} produto(s)`, { tags: '@regression' }, () => {
      InventoryPage.addProducts(...products.slice(0, quantity))
      InventoryPage.cartCountShouldBe(quantity)
    })
  })

  it('remover produtos decrementa o contador até sumir', { tags: '@regression' }, () => {
    InventoryPage.addProducts(products[0], products[1])
    InventoryPage.removeProduct(products[0])
    InventoryPage.cartCountShouldBe(1)
    InventoryPage.removeProduct(products[1])
    InventoryPage.cartCountShouldBe(0)
  })

  const nameSorts = [
    { title: 'ordenação por nome A-Z', option: 'az', reverse: false },
    { title: 'ordenação por nome Z-A', option: 'za', reverse: true },
  ]
  nameSorts.forEach(({ title, option, reverse }) => {
    it(title, { tags: '@regression' }, () => {
      InventoryPage.sortBy(option)
      InventoryPage.getNames().then((names) => {
        expect(names).to.deep.equal(sorted(names, { reverse }))
      })
    })
  })

  const priceSorts = [
    { title: 'ordenação por preço crescente', option: 'lohi', reverse: false },
    { title: 'ordenação por preço decrescente', option: 'hilo', reverse: true },
  ]
  priceSorts.forEach(({ title, option, reverse }) => {
    it(title, { tags: '@regression' }, () => {
      InventoryPage.sortBy(option)
      InventoryPage.getPrices().then((prices) => {
        expect(prices).to.deep.equal(sorted(prices, { reverse }))
      })
    })
  })
})
