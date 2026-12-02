import LoginPage from '../pages/LoginPage'
import InventoryPage from '../pages/InventoryPage'

describe('Login', () => {
  beforeEach(() => {
    LoginPage.visit()
  })

  it('login válido redireciona para produtos', { tags: ['@smoke', '@regression'] }, () => {
    cy.fixture('test_data').then(({ users }) => {
      LoginPage.login(users.valid.username, users.valid.password)
    })
    InventoryPage.shouldBeLoaded()
  })

  // Cenários negativos data-driven: cada linha vira um teste independente
  const invalidLogins = [
    {
      title: 'usuário bloqueado exibe erro',
      username: 'locked_out_user',
      password: 'secret_sauce',
      message: 'Epic sadface: Sorry, this user has been locked out.',
    },
    {
      title: 'senha inválida exibe erro',
      username: 'standard_user',
      password: 'senha_errada',
      message: 'Epic sadface: Username and password do not match any user in this service',
    },
    {
      title: 'usuário inexistente exibe erro',
      username: 'usuario_fake',
      password: 'secret_sauce',
      message: 'Epic sadface: Username and password do not match any user in this service',
    },
    {
      title: 'campos vazios exibem erro',
      username: '',
      password: '',
      message: 'Epic sadface: Username is required',
    },
    {
      title: 'senha vazia exibe erro',
      username: 'standard_user',
      password: '',
      message: 'Epic sadface: Password is required',
    },
  ]

  invalidLogins.forEach(({ title, username, password, message }) => {
    it(title, { tags: '@regression' }, () => {
      LoginPage.login(username, password)
      LoginPage.shouldShowError(message)
      cy.location('pathname').should('eq', '/')
    })
  })
})
