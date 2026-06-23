import { Router } from 'express';
import { db } from '../db/index.js';
import { messages, users } from '../db/schema.js';
const route = Router();

route.get('/', (req, res) => {
  res.render('index');
});
route.get('/chat', (req, res) => {
  res.render('chat');
});
route.get('/chat/:id', (req, res) => {
  res.render('chatId');
});

export default route;
