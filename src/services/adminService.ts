import { Request, Response, NextFunction } from 'express';
import { User } from '../models/User';
import { logger } from '../utils/logger';

class AdminService {
  async getAllUsers(req: Request, res: Response, next: NextFunction) {
    try {
      const users = await User.findAll();
      res.json(users);
    } catch (error) {
      logger.error('Error fetching users', error);
      next(error);
    }
  }

  async updateUserRole(req: Request, res: Response, next: NextFunction) {
    const { userId, role } = req.body;
    try {
      const user = await User.findByPk(userId);
      if (!user) {
        return res.status(404).json({ message: 'User not found' });
      }
      user.role = role;
      await user.save();
      res.json(user);
    } catch (error) {
      logger.error('Error updating user role', error);
      next(error);
    }
  }
}

export const adminService = new AdminService();