import { Router } from 'express';
import { login, getMe, changePassword } from '../controllers/authController';
import { protect } from '../middleware/auth';

const router = Router();
router.post('/login', login);
router.get('/me', protect, getMe);
router.patch('/change-password', protect, changePassword);

export default router;
