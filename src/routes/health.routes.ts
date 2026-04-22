import { Router } from 'express';
import { getHealthCheck, getHelloWorld } from '../controllers/health.controller';

const router = Router();

router.get('/health', getHealthCheck);
router.get('/hello', getHelloWorld);

export default router;
