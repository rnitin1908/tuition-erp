import { Request, Response, NextFunction } from 'express';
import { ApiError } from '../utils/ApiError';
import { verifyAccessToken } from '../utils/jwt';
import { UserRole } from '@tuition-erp/shared';

export interface AuthRequest extends Request {
  user?: {
    userId: string;
    email: string;
    role: string;
  };
}

/**
 * Middleware to authenticate JWT token from Authorization header
 */
export const authenticate = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      throw ApiError.unauthorized('No token provided');
    }

    const token = authHeader.split(' ')[1];
    const decoded = verifyAccessToken(token);

    req.user = decoded;
    next();
  } catch (error) {
    next(ApiError.unauthorized('Invalid or expired token'));
  }
};

/**
 * Middleware to authorize based on user roles
 * @param roles Array of allowed roles
 */
export const authorize = (...roles: string[]) => {
  return (req: AuthRequest, res: Response, next: NextFunction) => {
    if (!req.user) {
      return next(ApiError.unauthorized('Authentication required'));
    }

    if (!roles.includes(req.user.role)) {
      return next(ApiError.forbidden('Insufficient permissions'));
    }

    next();
  };
};

/**
 * Combined auth guard with role checking
 * Usage: authGuard('ADMIN', 'TEACHER')
 */
export const authGuard = (...allowedRoles: UserRole[]) => {
  return [
    authenticate,
    (req: AuthRequest, res: Response, next: NextFunction) => {
      if (!req.user) {
        return next(ApiError.unauthorized('Authentication required'));
      }

      if (allowedRoles.length > 0 && !allowedRoles.includes(req.user.role as UserRole)) {
        return next(
          ApiError.forbidden(`Access restricted to: ${allowedRoles.join(', ')}`)
        );
      }

      next();
    },
  ];
};
