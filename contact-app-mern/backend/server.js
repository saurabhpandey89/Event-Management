import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import contactRoutes from './routes/contactRoutes.js';
import aboutRoutes from './routes/aboutRoutes.js';
import errorHandler from './middleware/errorHandler.js';

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// MongoDB Connection (connect before starting server)
const mongooseOptions = {
  useNewUrlParser: true,
  useUnifiedTopology: true,
  serverSelectionTimeoutMS: 10000, // 10s
};

mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/contact-app', mongooseOptions)
  .then(() => {
    console.log('✅ MongoDB connected successfully');
    // Start server only after DB connection
    startServer();
  })
  .catch((err) => {
    console.error('❌ MongoDB connection error:', err);
    console.error('The server will continue to run but database operations will fail until MongoDB is available.');
    // Still start server so developer can receive 503s, but avoid buffering by handling DB checks in routes if needed.
    startServer();
  });

mongoose.connection.on('disconnected', () => {
  console.warn('⚠️ MongoDB disconnected');
});

mongoose.connection.on('reconnected', () => {
  console.log('🔁 MongoDB reconnected');
});

// Routes
app.use('/api/contact', contactRoutes);
app.use('/api/about', aboutRoutes);

// Serve uploaded files
import path from 'path';
app.use('/uploads', express.static(path.join(process.cwd(), 'backend', 'uploads')));

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.status(200).json({ message: 'Backend is running' });
});

// 404 Handler
app.use((req, res) => {
  res.status(404).json({ message: 'Route not found' });
});

// Error Handler Middleware
app.use(errorHandler);

// Start Server with error handling to avoid EADDRINUSE crashes
const PORT = process.env.PORT || 5000;
let server;

function startServer() {
  if (server) return; // already started
  server = app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
    console.log(`📧 Contact API: http://localhost:${PORT}/api/contact`);
  });

  server.on('error', (err) => {
    if (err.code === 'EADDRINUSE') {
      console.error(`Port ${PORT} is already in use. Please free the port or set PORT environment variable to a different value.`);
      // Do not crash the process immediately; allow nodemon to wait for changes.
    } else {
      console.error('Server error:', err);
      process.exit(1);
    }
  });
}
