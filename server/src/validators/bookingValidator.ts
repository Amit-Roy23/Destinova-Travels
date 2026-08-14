import { z } from 'zod';

export const bookingSchema = z.object({
  packageId: z.string().min(1, 'Package selection is required'),
  name: z.string().min(2, 'Name is required'),
  email: z.string().email('Invalid email address'),
  phone: z.string().min(7, 'Phone number is required'),
  numberOfTravelers: z.number().int().min(1, 'At least 1 traveler required'),
  travelDate: z.string().min(1, 'Travel date is required'),
  message: z.string().optional(),
});
