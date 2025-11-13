import express from 'express';
import { verifyToken } from '../controllers/auth.controller.js';

const router = express.Router();

/**
 * POST /api/v1/auth/verify
 * body: { accessToken }
 */
router.post('/verify', verifyToken);

export default router;
