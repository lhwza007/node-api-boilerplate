import app from './app';
import env from './config/env';

const PORT = env.PORT;

const server = app.listen(PORT, () => {
  console.log('┌─────────────────────────────────────────────┐');
  console.log('│                                             │');
  console.log(`│   🚀 Server running on port ${PORT}            │`);
  console.log(`│   📌 Environment: ${env.NODE_ENV.padEnd(22)}  │`);
  console.log(`│   🔗 http://localhost:${PORT}${env.API_PREFIX.padEnd(14)}  │`);
  console.log('│                                             │');
  console.log('└─────────────────────────────────────────────┘');
});

// Graceful shutdown
const gracefulShutdown = (signal: string): void => {
  console.log(`\n⚡ ${signal} received. Shutting down gracefully...`);
  server.close(() => {
    console.log('✅ Server closed.');
    process.exit(0);
  });

  // Force shutdown after 10 seconds
  setTimeout(() => {
    console.error('⛔ Could not close connections in time, forcefully shutting down.');
    process.exit(1);
  }, 10_000);
};

process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));
process.on('SIGINT', () => gracefulShutdown('SIGINT'));

// Handle unhandled promise rejections
process.on('unhandledRejection', (reason: unknown) => {
  console.error('❌ Unhandled Rejection:', reason);
});

// Handle uncaught exceptions
process.on('uncaughtException', (error: Error) => {
  console.error('❌ Uncaught Exception:', error);
  process.exit(1);
});

export default server;
