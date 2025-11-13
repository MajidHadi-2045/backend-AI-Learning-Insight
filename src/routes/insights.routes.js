import express from 'express';
import { supabaseAuth } from '../middlewares/auth.middleware.js';
import { generateInsight, getInsights } from '../controllers/insights.controller.js';

const router = express.Router();

router.post('/generate', supabaseAuth, generateInsight);
router.get('/', supabaseAuth, getInsights);

export default router;
