import { Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcrypt';
import { getRepository } from 'typeorm';
import { User } from '../entities/User';
import { logger } from '../utils/logger';

const generateToken = (user: User) => {
  return jwt.sign({ id: user.id, role: user.role }, process.env.JWT_SECRET!, { expiresIn: '1h' });
};

export class AuthController {
  async login(req: Request, res: Response): Promise<Response> {
    const { email, password } = req.body;
    try {
      const user = await getRepository(User).findOne({ where: { email } });
      if (!user || !bcrypt.compareSync(password, user.password)) {
        return res.status(401).json({ message: 'Invalid credentials' });
      }
      const token = generateToken(user);
      return res.status(200).json({ token });
    } catch (error) {
      logger.error('Error logging in', error);
      return res.status(500).json({ message: 'Internal Server Error' });
    }
  }

  async register(req: Request, res: Response): Promise<Response> {
    const { name, email, password } = req.body;
    try {
      const existingUser = await getRepository(User).findOne({ where: { email } });
      if (existingUser) {
        return res.status(400).json({ message: 'User already exists' });
      }
      const hashedPassword = bcrypt.hashSync(password, 10);
      const newUser = getRepository(User).create({ name, email, password: hashedPassword });
      const result = await getRepository(User).save(newUser);
      const token = generateToken(result);
      return res.status(201).json({ token });
    } catch (error) {
      logger.error('Error registering user', error);
      return res.status(500).json({ message: 'Internal Server Error' });
    }
  }
}