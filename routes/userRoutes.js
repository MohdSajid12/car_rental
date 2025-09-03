import express from 'express';
import { getUserData, login, logout, register } from '../controllers/userController.js';
import { authMiddleware } from '../middleware/authMiddleware.js';

const router = express.Router();


router.post('/register', register);
router.post('/login', login);
router.post('/logout' ,logout)

//getUserdata
router.get('/get-user-data' ,authMiddleware , getUserData);

export default router;
