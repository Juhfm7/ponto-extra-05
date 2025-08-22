// App principal
const express = require('express');
const bodyParser = require('body-parser');
const { login } = require('./controllers/authController');

const app = express();
app.use(bodyParser.json());

app.post('/login', login);

module.exports = app;
