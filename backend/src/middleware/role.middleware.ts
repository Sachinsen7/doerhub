import { Response, NextFunction } from 'express';
import { ApiResponse } from '../utils/response.util';
import { AuthRequest } from '../types/express';
import { USER_ROLES } from '../config/constants';

export const authorize = (...roles: string[]) => {
    return (req: AuthRequest, res: Response, next: NextFunction) => {
        if (!req.user) {
            return ApiResponse.unauthorized(res, 'Authentication required');
        }

        if (!roles.includes(req.user.role)) {
            return ApiResponse.forbidden(res, 'You do not have permission to access this resource');
        }

        next();
    };
};

export const isAdmin = authorize(USER_ROLES.ADMIN);