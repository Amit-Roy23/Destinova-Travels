import { z } from 'zod';

export const packageSchema = z.object({
  title: z.string().min(3, 'Title is required'),
  destination: z.string().min(2, 'Destination is required'),
  category: z.enum(['domestic', 'international']),
  description: z.string().min(10, 'Description must be at least 10 characters'),
  itinerary: z.array(
    z.object({
      day: z.number(),
      title: z.string(),
      description: z.string(),
    })
  ).default([]),
  inclusions: z.array(z.string()).default([]),
  exclusions: z.array(z.string()).default([]),
  price: z.number().positive('Price must be greater than 0'),
  discountPrice: z.number().optional(),
  duration: z.object({
    days: z.number().int().positive(),
    nights: z.number().int().nonnegative(),
  }),
  images: z.array(z.string()).default([]),
  featured: z.boolean().default(false),
  rating: z.number().min(0).max(5).default(4.8),
});
