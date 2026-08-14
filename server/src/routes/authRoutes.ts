import { Router } from 'express';
import { loginAdmin, getMe, seedAdmin } from '../controllers/authController';
import { protectAdmin } from '../middlewares/auth';
import { validate } from '../middlewares/validate';
import { loginSchema } from '../validators/authValidator';

const router = Router();

router.post('/login', validate(loginSchema), loginAdmin);
router.get('/me', protectAdmin, getMe);
router.post('/seed-admin', seedAdmin);

export default router;
