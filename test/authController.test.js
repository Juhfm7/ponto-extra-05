const chai = require('chai');
const sinon = require('sinon');
const supertest = require('supertest');
const app = require('../src/app');
const authService = require('../src/services/authService');

const { expect } = chai;

describe('AuthController', () => {
  let loginStub;

  beforeEach(() => {
    loginStub = sinon.stub(authService, 'login');
  });

  afterEach(() => {
    loginStub.restore();
  });

  it('deve retornar sucesso no login', async () => {
    loginStub.returns({ success: true, message: 'Login realizado com sucesso!' });
    const res = await supertest(app)
      .post('/login')
      .send({ username: 'admin', password: '123456' });
    expect(res.status).to.equal(200);
    expect(res.body.success).to.be.true;
  });

  it('deve retornar erro para login inválido', async () => {
    loginStub.returns({ success: false, message: 'Usuário ou senha inválidos.' });
    const res = await supertest(app)
      .post('/login')
      .send({ username: 'admin', password: 'wrong' });
    expect(res.status).to.equal(401);
    expect(res.body.success).to.be.false;
  });

  it('deve chamar o service com os parâmetros corretos', async () => {
    loginStub.returns({ success: true, message: 'Login realizado com sucesso!' });
    await supertest(app)
      .post('/login')
      .send({ username: 'user', password: 'pass' });
    expect(loginStub.calledWith('user', 'pass')).to.be.true;
  });

  it('deve retornar mensagem correta de sucesso', async () => {
    loginStub.returns({ success: true, message: 'Login realizado com sucesso!' });
    const res = await supertest(app)
      .post('/login')
      .send({ username: 'admin', password: '123456' });
    expect(res.body.message).to.equal('Login realizado com sucesso!');
  });

  it('deve retornar mensagem correta de erro', async () => {
    loginStub.returns({ success: false, message: 'Usuário ou senha inválidos.' });
    const res = await supertest(app)
      .post('/login')
      .send({ username: 'admin', password: 'wrong' });
    expect(res.body.message).to.equal('Usuário ou senha inválidos.');
  });
});
