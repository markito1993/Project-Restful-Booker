

// Token
Cypress.Commands.add('getToken', () => {
  return cy.request('POST', '/auth', {
    username: 'admin',
    password: 'password123'
  }).then(res => res.body.token);
});

// Create booking
Cypress.Commands.add('createBooking', (body) => {
  return cy.request('POST', '/booking', body);
});

// Get booking
Cypress.Commands.add('getBooking', (id) => {
  return cy.request('GET', `/booking/${id}`);
});

// Update booking
Cypress.Commands.add('updateBooking', (id, token, body) => {
  return cy.request({
    method: 'PUT',
    url: `/booking/${id}`,
    headers: { Cookie: `token=${token}` },
    body
  });
});

// Delete booking
Cypress.Commands.add('deleteBooking', (id, token) => {
  return cy.request({
    method: 'DELETE',
    url: `/booking/${id}`,
    headers: { Cookie: `token=${token}` }
  });
});

//API Response
Cypress.Commands.add('debugResponse', (res) => {
  cy.log(`Status: ${res.status}`);
  cy.log(`Body: ${JSON.stringify(res.body)}`);
});

// BookingID
Cypress.Commands.add('logBookingId', (id) => {
  cy.log(`Booking ID: ${id}`);
  console.log('Booking ID:', id);
});