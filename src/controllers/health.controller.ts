import { Request, Response } from 'express';
import env from '../config/env';

/**
 * @desc    Health check endpoint
 * @route   GET /api/v1/health
 * @access  Public
 */
export const getHealthCheck = (_req: Request, res: Response): void => {
  res.status(200).json({
    status: 'ok',
    environment: env.NODE_ENV,
    timestamp: new Date().toISOString(),
    uptime: `${Math.floor(process.uptime())}s`,
    memory: {
      heapUsed: `${Math.round(process.memoryUsage().heapUsed / 1024 / 1024)}MB`,
      heapTotal: `${Math.round(process.memoryUsage().heapTotal / 1024 / 1024)}MB`,
    },
  });
};

/**
 * @desc    Hello World endpoint
 * @route   GET /api/v1/hello
 * @access  Public
 */
export const getHelloWorld = (_req: Request, res: Response): void => {
  res.status(200).json({
    message: 'Hello, World! 🚀',
    version: '1.0.0',
    docs: 'Visit /api/v1/health for system status',
  });
};
