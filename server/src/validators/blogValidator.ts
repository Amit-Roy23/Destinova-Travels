import { z } from 'zod';

export const blogSchema = z.object({
  title: z.string().min(5, 'Title must be at least 5 characters'),
  coverImage: z.string().url('Cover image must be a valid URL'),
  content: z.string().min(20, 'Content must be at least 20 characters'),
  author: z.string().default('Destinova Team'),
  tags: z.array(z.string()).default([]),
});
