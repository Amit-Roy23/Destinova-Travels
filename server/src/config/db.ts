import mongoose from 'mongoose';
import { env } from './env';

export const connectDB = async (): Promise<boolean> => {
  try {
    const conn = await mongoose.connect(env.MONGO_URI);
    console.log(`[Database] MongoDB Connected: ${conn.connection.host}`);
    return true;
  } catch (error: any) {
    console.warn(`[Database Warning] Could not connect to MongoDB at ${env.MONGO_URI}.`);
    console.warn(`Error message: ${error.message}`);
    console.warn(`[Database Note] Server will run with fallback mock handling until MongoDB is active.`);
    return false;
  }
};
