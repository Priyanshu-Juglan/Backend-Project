import dotenv from 'dotenv';
import express from 'express';
import connectDB from './db/index.js';

dotenv.config({
  path: './.env'
});

const app = express();

const startServer = async () => {
  try {
    await connectDB();

    app.listen(process.env.PORT || 8000, () => {
      console.log(`App is listening on port ${process.env.PORT || 8000}`);
    });
  } catch (error) {
    console.error('Server startup failed:', error);
    process.exit(1);
  }
};

startServer();
console.log('Mongo URI loaded:', Boolean(process.env.MONGODB_URI));