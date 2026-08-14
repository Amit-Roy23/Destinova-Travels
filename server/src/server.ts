import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import path from 'path';
import { env } from './config/env';
import { connectDB } from './config/db';
import routes from './routes';
import { errorHandler } from './middlewares/errorHandler';

const app = express();

// Middlewares
app.use(
  cors({
    origin: [env.CLIENT_URL, 'http://localhost:5173', 'http://127.0.0.1:5173'],
    credentials: true,
  })
);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(morgan('dev'));

// Static uploads serving
const uploadsDir = path.resolve(__dirname, '../uploads');
app.use('/uploads', express.static(uploadsDir));

// Health check endpoint
app.get('/health', (_req, res) => {
  res.status(200).json({
    status: 'ok',
    app: 'Destinova Travels API',
    time: new Date().toISOString(),
  });
});

// API v1 Versioned Router
app.use('/api/v1', routes);

// Global Error Handler
app.use(errorHandler);

// Connect DB & Start Server
const PORT = Number(env.PORT) || 5000;

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`\n==================================================`);
    console.log(`🚀 Destinova Travels API Server running on port ${PORT}`);
    console.log(`📡 Base URL: http://localhost:${PORT}/api/v1`);
    console.log(`📂 Uploads URL: http://localhost:${PORT}/uploads`);
    console.log(`==================================================\n`);
  });
});
