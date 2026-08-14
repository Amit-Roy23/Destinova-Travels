import { Router } from 'express';
import authRoutes from './authRoutes';
import packageRoutes from './packageRoutes';
import bookingRoutes from './bookingRoutes';
import enquiryRoutes from './enquiryRoutes';
import blogRoutes from './blogRoutes';
import uploadRoutes from './uploadRoutes';

const router = Router();

router.use('/auth', authRoutes);
router.use('/packages', packageRoutes);
router.use('/bookings', bookingRoutes);
router.use('/enquiries', enquiryRoutes);
router.use('/blog', blogRoutes);
router.use('/upload', uploadRoutes);

export default router;
