import express from 'express';
import authRoutes from './auth.routes.js';
import userRoutes from './users.routes.js';
import activityRoutes from './activities.routes.js';
import insightRoutes from './insights.routes.js';

const router = express.Router();

router.use('/auth', authRoutes);
router.use('/users', userRoutes);
router.use('/activities', activityRoutes);
router.use('/insights', insightRoutes);

export default router;
