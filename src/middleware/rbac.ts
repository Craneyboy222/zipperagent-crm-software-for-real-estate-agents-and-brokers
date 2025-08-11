import { Request, Response, NextFunction } from 'express';
import { Roles } from '../types/auth';

export const checkPermissions = (allowedRoles: Roles[]) => {
    return (req: Request, res: Response, next: NextFunction) => {
        const userRole = req.user.role;
        if (!allowedRoles.includes(userRole)) {
            return res.status(403).json({ message: 'Permission denied' });
        }
        next();
    };
};