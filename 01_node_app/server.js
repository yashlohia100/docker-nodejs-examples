import express from 'express';
import morgan from 'morgan';

const app = express();

app.use(morgan('dev'));

app.get('/', (req, res) => {
  res.status(200).send('Hello from the server!');
});

const port = 8000;

app.listen(port, () => {
  console.log(`Server is listening on port ${port}...`);
});
