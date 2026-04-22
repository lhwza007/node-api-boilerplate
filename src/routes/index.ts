import { Router } from 'express';
import healthRoutes from './health.routes';

const router = Router();

// Mount route modules
router.use('/', healthRoutes);

// Add more route modules here:
// router.use('/users', userRoutes);
// router.use('/posts', postRoutes);

export default router;
