import express from 'express';
import morgan from 'morgan';
import { userRouter } from './user/userRoutes.js';

const app = express();

app.use(morgan('dev'));

app.use(express.json());

app.get('/', (req, res) => {
  res.status(200).send('Hello from the server!');
});

app.use('/api/users', userRouter);

export { app };
