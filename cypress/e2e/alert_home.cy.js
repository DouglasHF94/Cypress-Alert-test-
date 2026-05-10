describe('Verificar Alert', () => {

  beforeEach(() => {
    cy.visit('/')
  })

  it('Validar Alert Simples', () => {
    cy.fixture('fixture').then(({ alertmsg }) => {
      cy.validateAlert(alertmsg)
    })

    cy.get('#alertBtn').click()
  })

  it('Validar Confirm OK', () => {
    cy.fixture('fixture').then(({ alertmsgconfir }) => {
      cy.validateConfirm(alertmsgconfir, true)
    })

    cy.get('#confirmBtn').click()

    cy.get('#demo')
      .should('contain', 'You pressed OK!')
  })

it('Validar Confirm Cancel', () => {
  cy.fixture('fixture').then(({ alertmsgconfir, alertmsgconfirN }) => {

    cy.validateConfirm(alertmsgconfir, false) // false = Cancel

    cy.get('#confirmBtn').click()

    cy.get('#demo')
      .should('contain', alertmsgconfirN)

  })
})

})