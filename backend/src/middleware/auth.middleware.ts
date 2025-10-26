import { Response, NextFunction } from 'express';
import { verifyToken } from '../utils/jwt.util';
import { ApiResponse } from '../utils/response.util';
import { AuthRequest } from '../types/express';

export const authenticate = (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
        const token = req.headers.authorization?.split(' ')[1];

        if (!token) {
            return ApiResponse.unauthorized(res, 'Authentication token required');
        }

        const decoded = verifyToken(token);
        req.user = decoded;
        next();
    } catch (error) {
        return ApiResponse.unauthorized(res, 'Invalid or expired token');
    }
};