import { app } from './src/app.js';
import { connectToPostgresAndSyncDatabase } from './src/config/postgresdb.js';

await connectToPostgresAndSyncDatabase();

const port = process.env.PORT || 8000;
app.listen(port, () => {
  console.log(`Server is listening on port ${port}...`);
});
