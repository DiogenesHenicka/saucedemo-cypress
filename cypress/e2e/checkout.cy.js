import InventoryPage from '../pages/InventoryPage'
import CartPage from '../pages/CartPage'
import CheckoutPage from '../pages/CheckoutPage'

describe('Checkout', () => {
  let data

  before(() => {
    cy.fixture('test_data').then((fixture) => {
      data = fixture
    })
  })

  beforeEach(() => {
    cy.loginAsStandardUser()
  })

  /** Adiciona os N primeiros produtos e abre a etapa de dados do cliente. */
  const goToCheckoutWith = (quantity) => {
    InventoryPage.addProducts(...data.products.slice(0, quantity))
    InventoryPage.goToCart()
    CartPage.checkout()
  }

  it('fluxo completo até "Thank you for your order!"', { tags: ['@smoke', '@regression'] }, () => {
    goToCheckoutWith(2)
    CheckoutPage.fillCustomer(data.customer)
    CheckoutPage.overviewShouldBeLoaded()
    CheckoutPage.finish()
    CheckoutPage.orderShouldBeComplete()
    // Após o pedido o carrinho deve ficar vazio
    InventoryPage.cartCountShouldBe(0)
  })

  const requiredFields = [
    { title: 'nome vazio exibe erro', customer: { lastName: 'Silva', postalCode: '01310-100' }, message: 'Error: First Name is required' },
    { title: 'sobrenome vazio exibe erro', customer: { firstName: 'Maria', postalCode: '01310-100' }, message: 'Error: Last Name is required' },
    { title: 'CEP vazio exibe erro', customer: { firstName: 'Maria', lastName: 'Silva' }, message: 'Error: Postal Code is required' },
    { title: 'todos os campos vazios exibem erro', customer: {}, message: 'Error: First Name is required' },
  ]
  requiredFields.forEach(({ title, customer, message }) => {
    it(title, { tags: '@regression' }, () => {
      goToCheckoutWith(1)
      CheckoutPage.fillCustomer(customer)
      CheckoutPage.shouldShowError(message)
    })
  })

  ;[1, 3, 6].forEach((quantity) => {
    it(`total = subtotal + imposto com ${quantity} item(ns)`, { tags: '@regression' }, () => {
      goToCheckoutWith(quantity)
      CheckoutPage.fillCustomer(data.customer)
      CheckoutPage.overviewShouldBeLoaded()
      CheckoutPage.totalsShouldBeConsistent()
    })
  })
})
