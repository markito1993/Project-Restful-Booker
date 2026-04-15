

describe('Restful Booker API - Cypress Tests', () => {

  let token;
  let bookingId;

  before(() => {
    cy.getToken().then(t => token = t);
  });

  it('Full booking lifecycle', () => {

    cy.fixture('booking').then(data => {

      // 1. CREATE BOOKING
      cy.createBooking(data).then(res => {
        expect(res.status).to.eq(200);

        bookingId = res.body.bookingid;
        cy.log(`Created booking ID: ${bookingId}`);

        // 2. GET BOOKING
        cy.getBooking(bookingId).then(getRes => {
          expect(getRes.status).to.eq(200);
        });

        // 3. UPDATE BOOKING
        cy.updateBooking(bookingId, token, {
          firstname: 'Updated',
          lastname: 'QA',
          totalprice: 200,
          depositpaid: false,
          bookingdates: {
            checkin: '2024-02-01',
            checkout: '2024-02-05'
          }
        }).then(updateRes => {
          expect(updateRes.status).to.eq(200);
        });

        // 4. DELETE BOOKING
        cy.deleteBooking(bookingId, token).then(deleteRes => {
          expect(deleteRes.status).to.eq(201);
        });

      });

    });

  });


  it('Invalid booking', () => {
    cy.request({
      method: 'POST',
      url: '/booking',
      failOnStatusCode: false,
      body: {
        firstname: 'Bug',
        lastname: 'Test',
        totalprice: -100,
        depositpaid: true,
        bookingdates: {
          checkin: '2024-01-01',
          checkout: '2024-01-05'
        }
      }
    }).then(res => {
      expect(res.status).to.eq(200);
      expect(res.body).to.exist;

    });
  });

});