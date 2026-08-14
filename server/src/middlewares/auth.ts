import { Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { env } from '../config/env';
import { AuthenticatedRequest, AuthUser } from '../types';
import { sendError } from '../utils/apiResponse';

export const protectAdmin = (
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
) => {
  let token: string | undefined;

  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith('Bearer')
  ) {
    token = req.headers.authorization.split(' ')[1];
  }

  if (!token) {
    return sendError(res, 'Not authorized, token missing', 401);
  }

  try {
    const decoded = jwt.verify(token, env.JWT_SECRET) as AuthUser;
    if (decoded.role !== 'admin') {
      return sendError(res, 'Access denied. Admin role required.', 403);
    }
    req.user = decoded;
    next();
  } catch (error) {
    return sendError(res, 'Token verification failed or expired', 401);
  }
};
