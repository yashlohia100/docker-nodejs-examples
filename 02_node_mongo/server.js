import { app } from './src/app.js';
import { connectToMongoDB } from './src/config/mongodb.js';

await connectToMongoDB();

const port = process.env.PORT || 8000;

app.listen(port, () => {
  console.log(`Server is listening on port ${port}...`);
});
