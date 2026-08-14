import { Router } from 'express';
import { createEnquiry, getEnquiries, updateEnquiryStatus } from '../controllers/enquiryController';
import { protectAdmin } from '../middlewares/auth';
import { validate } from '../middlewares/validate';
import { enquirySchema } from '../validators/enquiryValidator';

const router = Router();

router.post('/', validate(enquirySchema), createEnquiry);
router.get('/', protectAdmin, getEnquiries);
router.patch('/:id/status', protectAdmin, updateEnquiryStatus);

export default router;
