import express from 'express';
import { supabaseAuth } from '../middlewares/auth.middleware.js';
import { getAllUsers, getUserById, createUser } from '../controllers/users.controller.js';

const router = express.Router();

router.get('/', supabaseAuth, getAllUsers);
router.post('/', supabaseAuth, createUser);
router.get('/:id', supabaseAuth, getUserById);

export default router;
