import mongoose from 'mongoose';
import { config } from './env';

export const connectDatabase = async () => {
  try {
    const mongoUri = config.database.url;
    
    await mongoose.connect(mongoUri);
    
    console.log('✅ MongoDB connected successfully');
    
    mongoose.connection.on('error', (error) => {
      console.error('❌ MongoDB connection error:', error);
    });
    
    mongoose.connection.on('disconnected', () => {
      console.log('⚠️  MongoDB disconnected');
    });
  } catch (error) {
    console.error('❌ MongoDB connection failed:', error);
    process.exit(1);
  }
};

export const disconnectDatabase = async () => {
  try {
    await mongoose.disconnect();
    console.log('✅ MongoDB disconnected successfully');
  } catch (error) {
    console.error('❌ Error disconnecting MongoDB:', error);
  }
};

// Removed the line that referenced prisma, as it is no longer relevant
// if (process.env.NODE_ENV !== 'production') globalThis.prisma = prisma;

// Removed the export default prisma line, as prisma is no longer defined
