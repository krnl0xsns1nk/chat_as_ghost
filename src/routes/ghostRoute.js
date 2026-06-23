import express from 'express';
const route = express.Router();

route.get('/ghost', (req, res) => {
  res.render('ghost');
});

route.get('/g', (req, res) => {
  res.render('ghost');
});

route.get('/g/:id', (req, res) => {
  res.render('ghostId');
});
export default route;
