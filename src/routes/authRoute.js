import express from 'express';
import { signup, login, logout } from '../controls/authControl.js';
const route = express.Router();

route.get('/', (req, res) => {
  res.render('auth');
});
route.post('/', signup);

route.get('/login', (req, res) => {
  res.render('login');
});
route.post('/login', login);

route.get('/logout', (req, res) => {
  res.render('logout');
});
route.post('/logout', logout);

export default route;
