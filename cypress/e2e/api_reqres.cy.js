describe('API Testing for ReqRes', () => {
  const apiKey = 'reqres-free-v1'; 

  it('GET - List users', () => {
    cy.request({
      method: 'GET',
      url: 'https://reqres.in/api/users?page=2',
      headers: {
        'x-api-key': apiKey 
      },
      timeout: 15000 
    }).its('status')
      .should('eq', 200);
  });

  it('GET - Single user', () => {
    cy.request({
      method: 'GET',
      url: 'https://reqres.in/api/users/2',
      headers: {
        'x-api-key': apiKey 
      },
      timeout: 15000 
    }).its('status')
      .should('eq', 200);
  });

  it('POST - Create user', () => {
    const user = {
      name: 'John Doe',
      job: 'Software Engineer'
    };

    cy.request({
      method: 'POST',
      url: 'https://reqres.in/api/users',
      headers: {
        'x-api-key': apiKey 
      },
      body: user,
      timeout: 15000 
    }).then((response) => {
      expect(response.status).to.eq(201); 
      expect(response.body).to.have.property('name', 'John Doe');
      expect(response.body).to.have.property('job', 'Software Engineer');
    });
  });

  it('PUT - Update user', () => {
    const user = {
      name: 'John Doe Updated',
      job: 'Senior Software Engineer'
    };

    cy.request({
      method: 'PUT',
      url: 'https://reqres.in/api/users/2',
      headers: {
        'x-api-key': apiKey 
      },
      body: user,
      timeout: 15000 
    }).then((response) => {
      expect(response.status).to.eq(200); 
      expect(response.body).to.have.property('name', 'John Doe Updated');
      expect(response.body).to.have.property('job', 'Senior Software Engineer');
    });
  });

  it('PATCH - Update partial user data', () => {
    const user = {
      job: 'Lead Software Engineer'
    };

    cy.request({
      method: 'PATCH',
      url: 'https://reqres.in/api/users/2',
      headers: {
        'x-api-key': apiKey 
      },
      body: user,
      timeout: 15000 
    }).then((response) => {
      expect(response.status).to.eq(200); 
      expect(response.body).to.have.property('job', 'Lead Software Engineer');
    });
  });

  it('DELETE - Delete user', () => {
    cy.request({
      method: 'DELETE',
      url: 'https://reqres.in/api/users/2',
      headers: {
        'x-api-key': apiKey 
      },
      timeout: 15000 
    }).then((response) => {
      expect(response.status).to.eq(204); 
    });
  });

  it('GET - List users again', () => {
    cy.request({
      method: 'GET',
      url: 'https://reqres.in/api/users?page=2',
      headers: {
        'x-api-key': apiKey 
      },
      timeout: 15000 
    }).its('status')
      .should('eq', 200);
  });
});
