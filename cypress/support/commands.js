

Cypress.Commands.add('validateAlert', (expectedMsg) => {
  cy.on('window:alert', (msg) => {
    expect(msg).to.equal(expectedMsg)
  })
})

Cypress.Commands.add('validateConfirm', (expectedMsg, action = true) => {
  cy.on('window:confirm', (msg) => {
    expect(msg).to.equal(expectedMsg)
    return action // true = OK | false = Cancel
  })
})
