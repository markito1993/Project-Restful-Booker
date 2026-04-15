

This project demonstrates automated API testing of the Restful Booker platform using Cypress.
The objective is to validate core booking functionality and identify defects through both positive and negative test scenarios.

Decided to use cypress because:
Built-in API testing support (cy.request)
Fast setup and simple configuration
Clear and readable syntax
Excellent debugging capabilities (UI runner, logs)
Ability to extend to UI testing if needed

This makes it well-suited for testing REST APIs efficiently.

Test Strategy:
    Functional Testing
Validate core CRUD operations:

Create booking
Retrieve booking
Update booking
Delete booking

    Negative Testing
Identify validation issues by testing:

Invalid data inputs
Missing required fields
Incorrect date ranges
Negative values

    API Validation
Verify HTTP status codes
Validate response structure and data consistency

    Maintainability
Custom commands used for reusable API logic
Fixtures used to separate test data from test logic


    Functional Tests (booking.cy.js)
Create booking successfully
Retrieve booking by ID
Update booking data
Delete booking
    
    Bug / Negative Tests (bugs.cy.js)
Negative price accepted
Invalid date range accepted
Missing required fields behavior inconsistency

Note: Some tests intentionally fail to highlight API validation issues.

    Reports:
Test execution reports are generated using Mochawesome:

HTML reports provide pass/fail status and logs
Booking IDs are captured and stored as evidence of API behavior

    Conclusion
This project demonstrates:

Clean API test automation using Cypress
Effective use of reusable commands and fixtures
Strong focus on negative testing and bug identification