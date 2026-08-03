import mongoose from 'mongoose';
import { config } from './env';

export const connectDB = async (): Promise<void> => {
  try {
    const conn = await mongoose.connect(config.MONGODB_URI, {
      serverSelectionTimeoutMS: 5000,
    });
    console.log(`✅ MongoDB connected: ${conn.connection.host}`);
  } catch (error: any) {
    console.warn('⚠️  MongoDB connection warning:', error.message || error);
    console.warn('⚠️  Running server without active DB connection. Update MONGODB_URI in backend/.env when ready.');
  }
};
