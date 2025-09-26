import { Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';

import { getLogger } from '@/app/config/logger.config';

import { getCache, setCache } from '@/app/config/redis.config';

import { User } from '@/db/models/User';
import { AuthenticatedRequest } from '@/types';
import { sendResponse } from '@/util/helpers/sendResponse.helper';

const JWT_SECRET = process.env['JWT_SECRET'] || 'your-super-secret-jwt-key';
const logger = getLogger('auth middleware');

export const authenticate = async (
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    let token: string | undefined;
    // 1. Check Bearer token
    const authHeader = req.headers.authorization;
    if (authHeader?.startsWith('Bearer ')) {
      token = authHeader.substring(7);
    }

    // If no token found, return error
    if (!token) {
      sendResponse(res, 401, false, 'Access token required');
      return;
    }

    // Verify JWT token
    const decoded = jwt.verify(token, JWT_SECRET) as { userId: string };

    // Check cache first
    const cacheKey = `user:${decoded.userId}`;
    let userData = await getCache<{
      _id: string;
      email: string;
      role: string;
      permissions: string[];
    }>(cacheKey);

    if (!userData) {
      const user = await User.findById(decoded.userId)
        .select('email role isActive')
        .populate({
          path: 'role',
          select: 'name permissions',
          populate: {
            path: 'permissions',
            select: 'name resource action',
          },
        });

      if (!user || !user.isActive) {
        sendResponse(res, 401, false, 'Invalid or inactive user');
        return;
      }

      const role = user.role as any;
      const permissions = role.permissions.map((perm: any) => `${perm.resource}:${perm.action}`);

      userData = {
        _id: user._id.toString(),
        email: user.email,
        role: role.name,
        permissions,
      };

      // Cache user data for 15 minutes
      await setCache(cacheKey, userData, 900);
    }

    req.user = userData;
    next();
  } catch (error) {
    logger.error('Authentication error:', error);
    sendResponse(res, 401, false, 'Invalid token');
  }
};

export const authorize = (requiredPermissions: string[]) => {
  return (req: AuthenticatedRequest, res: Response, next: NextFunction): void => {
    if (!req.user) {
      sendResponse(res, 401, false, 'Authentication required');
      return;
    }

    const hasPermission = requiredPermissions.every((permission) =>
      req.user!.permissions.includes(permission),
    );

    if (!hasPermission) {
      sendResponse(res, 403, false, 'Insufficient permissions');
      return;
    }

    next();
  };
};

export const requireRole = (requiredRoles: string[]) => {
  return (req: AuthenticatedRequest, res: Response, next: NextFunction): void => {
    if (!req.user) {
      sendResponse(res, 401, false, 'Authentication required');
      return;
    }

    if (!requiredRoles.includes(req.user.role)) {
      sendResponse(res, 403, false, 'Insufficient role privileges');
      return;
    }

    next();
  };
};
