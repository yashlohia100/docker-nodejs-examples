import { app } from './src/app.js';
import { connectAndSyncDatabase } from './src/config/database.js';

await connectAndSyncDatabase();

const port = process.env.PORT || 8000;
app.listen(port, () => {
  console.log(`Server is listening on port ${port}...`);
});
