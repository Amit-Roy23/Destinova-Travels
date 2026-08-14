import { Router } from 'express';
import { createBooking, getBookings, updateBookingStatus } from '../controllers/bookingController';
import { protectAdmin } from '../middlewares/auth';
import { validate } from '../middlewares/validate';
import { bookingSchema } from '../validators/bookingValidator';

const router = Router();

router.post('/', validate(bookingSchema), createBooking);
router.get('/', protectAdmin, getBookings);
router.patch('/:id/status', protectAdmin, updateBookingStatus);

export default router;
