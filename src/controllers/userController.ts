import { Request, Response } from 'express';
import { validationResult } from 'express-validator';
import { getRepository } from 'typeorm';
import { User } from '../entities/User';
import { logger } from '../utils/logger';

export class UserController {
  async getAllUsers(req: Request, res: Response): Promise<Response> {
    try {
      const users = await getRepository(User).find();
      return res.status(200).json(users);
    } catch (error) {
      logger.error('Error fetching users', error);
      return res.status(500).json({ message: 'Internal Server Error' });
    }
  }

  async getUserById(req: Request, res: Response): Promise<Response> {
    try {
      const user = await getRepository(User).findOne(req.params.id);
      if (!user) {
        return res.status(404).json({ message: 'User not found' });
      }
      return res.status(200).json(user);
    } catch (error) {
      logger.error('Error fetching user', error);
      return res.status(500).json({ message: 'Internal Server Error' });
    }
  }

  async createUser(req: Request, res: Response): Promise<Response> {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    try {
      const newUser = getRepository(User).create(req.body);
      const result = await getRepository(User).save(newUser);
      return res.status(201).json(result);
    } catch (error) {
      logger.error('Error creating user', error);
      return res.status(500).json({ message: 'Internal Server Error' });
    }
  }

  async updateUser(req: Request, res: Response): Promise<Response> {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    try {
      const user = await getRepository(User).findOne(req.params.id);
      if (!user) {
        return res.status(404).json({ message: 'User not found' });
      }
      getRepository(User).merge(user, req.body);
      const result = await getRepository(User).save(user);
      return res.status(200).json(result);
    } catch (error) {
      logger.error('Error updating user', error);
      return res.status(500).json({ message: 'Internal Server Error' });
    }
  }

  async deleteUser(req: Request, res: Response): Promise<Response> {
    try {
      const user = await getRepository(User).findOne(req.params.id);
      if (!user) {
        return res.status(404).json({ message: 'User not found' });
      }
      await getRepository(User).delete(req.params.id);
      return res.status(204).send();
    } catch (error) {
      logger.error('Error deleting user', error);
      return res.status(500).json({ message: 'Internal Server Error' });
    }
  }
}