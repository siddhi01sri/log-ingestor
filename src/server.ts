import 'dotenv/config';

import app from './app';
import { connectDB } from './config/db';

const port = process.env.PORT || 3000;

connectDB()
  .then(() => {
    app.listen(port, () => {
      console.log(`Server running on port ${port}`);
    });
  })
  .catch((error) => {
    const message = error instanceof Error ? error.message : 'Unknown error';
    console.error('MongoDB connection failed:', message);
    process.exit(1);
  });
