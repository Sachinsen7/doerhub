import { Request, Response, NextFunction } from 'express';
import { ApiResponse } from '../utils/response.util';

export interface CustomError extends Error {
    statusCode?: number;
    code?: number;
}

export const errorHandler = (
    err: CustomError,
    req: Request,
    res: Response,
    next: NextFunction
) => {
    console.error('Error:', err);

    if (err.name === 'ValidationError') {
        return ApiResponse.badRequest(res, err.message);
    }

    if (err.code === 11000) {
        return ApiResponse.conflict(res, 'Resource already exists');
    }

    if (err.name === 'CastError') {
        return ApiResponse.badRequest(res, 'Invalid ID format');
    }

    if (err.name === 'JsonWebTokenError') {
        return ApiResponse.unauthorized(res, 'Invalid token');
    }

    if (err.name === 'TokenExpiredError') {
        return ApiResponse.unauthorized(res, 'Token expired');
    }

    const statusCode = err.statusCode || 500;
    const message = err.message || 'Internal Server Error';

    return ApiResponse.error(res, message, statusCode, process.env.NODE_ENV === 'development' ? err.stack : undefined);
};

export const notFound = (req: Request, res: Response) => {
    ApiResponse.notFound(res, `Route ${req.originalUrl} not found`);
};