// Service de autenticação
const User = require('../models/user');

class AuthService {
  constructor() {
    // Usuário fixo para exemplo
    this.user = new User('admin', '123456');
  }

  login(username, password) {
    if (username === this.user.username && password === this.user.password) {
      return { success: true, message: 'Login realizado com sucesso!' };
    }
    return { success: false, message: 'Usuário ou senha inválidos.' };
  }
}

module.exports = new AuthService();
