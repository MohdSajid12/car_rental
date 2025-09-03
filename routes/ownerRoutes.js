import express from 'express';
import { authMiddleware } from '../middleware/authMiddleware.js';
import { changeRoleToOwner } from '../controllers/ownerController.js';

const router = express.Router();

//change-role-to-owner
router.post('/change-role',authMiddleware , changeRoleToOwner);


export default router;