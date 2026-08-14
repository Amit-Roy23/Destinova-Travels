import { Router } from 'express';
import {
  getPackages,
  getPackageById,
  getPackageBySlug,
  createPackage,
  updatePackage,
  deletePackage,
} from '../controllers/packageController';
import { protectAdmin } from '../middlewares/auth';
import { validate } from '../middlewares/validate';
import { packageSchema } from '../validators/packageValidator';

const router = Router();

router.get('/', getPackages);
router.get('/slug/:slug', getPackageBySlug);
router.get('/:id', getPackageById);

// Protected admin routes
router.post('/', protectAdmin, validate(packageSchema), createPackage);
router.put('/:id', protectAdmin, updatePackage);
router.delete('/:id', protectAdmin, deletePackage);

export default router;
