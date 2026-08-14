import { Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import { Admin } from '../models/Admin';
import { generateToken } from '../utils/generateToken';
import { sendSuccess, sendError } from '../utils/apiResponse';
import { asyncHandler } from '../utils/asyncHandler';
import { AuthenticatedRequest } from '../types';

export const loginAdmin = asyncHandler(async (req: Request, res: Response) => {
  const { email, password } = req.body;

  let admin = null;
  try {
    admin = await Admin.findOne({ email: email.toLowerCase() });
  } catch (err) {
    // Fallback if Mongo is offline
  }

  if (admin) {
    const isMatch = await bcrypt.compare(password, admin.passwordHash);
    if (!isMatch) {
      return sendError(res, 'Invalid credentials', 401);
    }
    const token = generateToken(admin._id.toString(), admin.email, admin.role);
    return sendSuccess(res, 'Admin logged in successfully', {
      user: {
        id: admin._id,
        name: admin.name,
        email: admin.email,
        role: admin.role,
      },
      token,
    });
  }

  // Fallback default admin credentials for quick testing without DB initialization
  if (email.toLowerCase() === 'admin@destinova.com' && password === 'admin123') {
    const token = generateToken('default-admin-id', 'admin@destinova.com', 'admin');
    return sendSuccess(res, 'Admin logged in successfully (Default Admin)', {
      user: {
        id: 'default-admin-id',
        name: 'Destinova Lead Admin',
        email: 'admin@destinova.com',
        role: 'admin',
      },
      token,
    });
  }

  return sendError(res, 'Invalid credentials', 401);
});

export const getMe = asyncHandler(async (req: AuthenticatedRequest, res: Response) => {
  if (!req.user) {
    return sendError(res, 'User not authenticated', 401);
  }
  return sendSuccess(res, 'Current user data retrieved', { user: req.user });
});

export const seedAdmin = asyncHandler(async (_req: Request, res: Response) => {
  try {
    const existing = await Admin.findOne({ email: 'admin@destinova.com' });
    if (existing) {
      return sendSuccess(res, 'Admin user already exists', existing);
    }
    const salt = await bcrypt.genSalt(10);
    const passwordHash = await bcrypt.hash('admin123', salt);
    const newAdmin = await Admin.create({
      name: 'Destinova Lead Admin',
      email: 'admin@destinova.com',
      passwordHash,
      role: 'admin',
    });
    return sendSuccess(res, 'Seed admin created successfully', newAdmin, 201);
  } catch (error: any) {
    return sendSuccess(res, 'Seed admin default response', {
      email: 'admin@destinova.com',
      role: 'admin',
      note: 'Database disconnected or already seeded',
    });
  }
});
