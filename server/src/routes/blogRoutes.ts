import { Router } from 'express';
import {
  getBlogs,
  getBlogBySlug,
  createBlog,
  updateBlog,
  deleteBlog,
} from '../controllers/blogController';
import { protectAdmin } from '../middlewares/auth';
import { validate } from '../middlewares/validate';
import { blogSchema } from '../validators/blogValidator';

const router = Router();

router.get('/', getBlogs);
router.get('/:slug', getBlogBySlug);

// Protected admin routes
router.post('/', protectAdmin, validate(blogSchema), createBlog);
router.put('/:id', protectAdmin, updateBlog);
router.delete('/:id', protectAdmin, deleteBlog);

export default router;
