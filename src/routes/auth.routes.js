import express from 'express';
import {isAuthenticated} from '../middleware/auth.middleware.js';
import { registerUser, loginUser,getCurrentUser } from '../controller/auth.controller.js';

const authRoutes = express.Router();

authRoutes.post('/register', registerUser);
authRoutes.post('/login', loginUser);
authRoutes.get('/user', isAuthenticated, getCurrentUser);

export default authRoutes;