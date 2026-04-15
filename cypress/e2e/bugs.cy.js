

describe('Bug Tests - API Validation Issues', () => {

  let bookingIds = [];

  it('BUG: Negative price still creates booking', () => {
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

      const id = res.body.bookingid;

      console.log('Booking ID:', id);
      cy.log(`Booking ID: ${id}`);

      expect(id).to.exist;

      bookingIds.push(id);

      cy.request(`/booking/${id}`).then(getRes => {
        expect(getRes.status).to.eq(200);
      });

      expect(res.status).to.eq(400);
    });
  });

  it('BUG: Invalid date range accepted', () => {
    cy.request({
      method: 'POST',
      url: '/booking',
      failOnStatusCode: false,
      body: {
        firstname: 'Bug',
        lastname: 'Test',
        totalprice: 100,
        depositpaid: true,
        bookingdates: {
          checkin: '2024-02-10',
          checkout: '2024-01-01'
        }
      }
    }).then(res => {

      const id = res.body.bookingid;

      console.log('Booking ID:', id);
      cy.log(`Booking ID: ${id}`);

      expect(id).to.exist;

      bookingIds.push(id);

      cy.request(`/booking/${id}`).then(getRes => {
        expect(getRes.status).to.eq(200);
      });

      expect(res.status).to.eq(400);
    });
  });

  it('BUG: Missing required fields still creates booking', () => {
    cy.request({
      method: 'POST',
      url: '/booking',
      failOnStatusCode: false,
      body: {
        totalprice: 100
      }
    }).then(res => {

      console.log('FULL RESPONSE:', res.body);

      const id = res.body.bookingid;

      if (id) {
        console.log('Booking ID:', id);
        cy.log(`Booking ID: ${id}`);

        bookingIds.push(id);

        cy.request(`/booking/${id}`).then(getRes => {
          expect(getRes.status).to.eq(200);
        });
      } else {
        console.log('No booking ID returned');
      }

      expect(res.status).to.eq(400);
    });
  });

  after(() => {

    cy.writeFile('cypress/reports/bookingIds.json', bookingIds);
  });

});
