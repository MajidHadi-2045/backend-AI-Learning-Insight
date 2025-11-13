import express from 'express';
import { supabaseAuth } from '../middlewares/auth.middleware.js';
import { addActivity, getActivities } from '../controllers/activities.controller.js';

const router = express.Router();

router.post('/', supabaseAuth, addActivity);
router.get('/', supabaseAuth, getActivities);

export default router;
