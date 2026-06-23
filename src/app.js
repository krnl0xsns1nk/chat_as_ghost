import 'dotenv/config';
import express from 'express';
import { db } from './db/index.js';
import route from './routes/route.js';
import authRoute from './routes/authRoute.js';
import ghostRoute from './routes/ghostRoute.js';

const app = express();
const PORT = process.env.PORT | 5000;

app.use(express.static('public'));
app.use(express.json());

app.set('view engine', 'ejs');

app.use('/', route);
app.use('/auth', authRoute);
app.use('/', ghostRoute);

app.listen(PORT, (_) => {
  console.log(`server is listen on port: ${PORT}`);
});
