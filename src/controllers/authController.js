// Controller de autenticação
const authService = require('../services/authService');

const login = (req, res) => {
  const { username, password } = req.body;
  const result = authService.login(username, password);
  if (result.success) {
    return res.status(200).json(result);
  }
  return res.status(401).json(result);
};

module.exports = { login };
