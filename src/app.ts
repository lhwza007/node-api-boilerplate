import express, { Application } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';

import env from './config/env';
import routes from './routes';
import { notFoundHandler, errorHandler } from './middlewares/error.middleware';

const app: Application = express();

// ---------------------------------------------------------------------------
// Security Middleware
// ---------------------------------------------------------------------------
app.use(helmet());                         // Set security-related HTTP headers
app.use(cors({ origin: env.CORS_ORIGIN })); // Enable CORS

// ---------------------------------------------------------------------------
// Body Parsing
// ---------------------------------------------------------------------------
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// ---------------------------------------------------------------------------
// Logging
// ---------------------------------------------------------------------------
if (env.NODE_ENV === 'development') {
  app.use(morgan('dev'));
} else {
  app.use(morgan('combined'));
}

// ---------------------------------------------------------------------------
// API Routes
// ---------------------------------------------------------------------------
app.use(env.API_PREFIX, routes);

// Root endpoint
app.get('/', (_req, res) => {
  res.status(200).json({
    message: 'Node.js API Boilerplate 🚀',
    health: `${env.API_PREFIX}/health`,
    hello: `${env.API_PREFIX}/hello`,
  });
});

// ---------------------------------------------------------------------------
// Error Handling
// ---------------------------------------------------------------------------
app.use(notFoundHandler);
app.use(errorHandler);

export default app;
