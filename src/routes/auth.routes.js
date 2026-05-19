import express from 'express';
import {isAuthenticated} from '../middleware/auth.middleware.js';
import { registerUser, loginUser, logoutUser, getCurrentUser } from '../controller/auth.controller.js';

const authRoutes = express.Router();

authRoutes.post('/register', registerUser);
authRoutes.post('/login', loginUser);
authRoutes.post('/logout', logoutUser);
authRoutes.get('/user', isAuthenticated, getCurrentUser);

export default authRoutes;