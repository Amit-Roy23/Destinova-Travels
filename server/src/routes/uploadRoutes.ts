import { Router } from 'express';
import { uploadImage } from '../controllers/uploadController';
import { protectAdmin } from '../middlewares/auth';
import { upload } from '../middlewares/upload';

const router = Router();

router.post('/', protectAdmin, upload.single('image'), uploadImage);

export default router;
