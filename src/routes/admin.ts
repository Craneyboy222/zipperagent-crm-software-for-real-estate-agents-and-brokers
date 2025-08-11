import express, { Request, Response, NextFunction } from 'express';
import { body, param, validationResult } from 'express-validator';
import { authenticateAdmin, authorizeAdmin } from '../middleware/auth';
import { createLogger } from '../utils/logger';
import { createUser, updateUser, deleteUser, listUsers } from '../controllers/adminController';

const router = express.Router();
const logger = createLogger('adminRoutes');

// Error handling middleware
const errorHandler = (err: Error, req: Request, res: Response, next: NextFunction) => {
  logger.error(err.message);
  res.status(500).json({ error: 'Internal Server Error' });
};

// Validation middleware
const validateRequest = (req: Request, res: Response, next: NextFunction) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

// Admin routes
router.use(authenticateAdmin);
router.use(authorizeAdmin);

// List all users
router.get('/users', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const users = await listUsers();
    res.json(users);
  } catch (error) {
    next(error);
  }
});

// Create a new user
router.post('/users',
  body('name').isString().isLength({ min: 1 }),
  body('email').isEmail(),
  body('password').isString().isLength({ min: 6 }),
  validateRequest,
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { name, email, password } = req.body;
      const newUser = await createUser(name, email, password);
      res.status(201).json(newUser);
    } catch (error) {
      next(error);
    }
  }
);

// Update a user
router.put('/users/:id',
  param('id').isUUID(),
  body('name').optional().isString().isLength({ min: 1 }),
  body('email').optional().isEmail(),
  body('password').optional().isString().isLength({ min: 6 }),
  validateRequest,
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { id } = req.params;
      const updates = req.body;
      const updatedUser = await updateUser(id, updates);
      res.json(updatedUser);
    } catch (error) {
      next(error);
    }
  }
);

// Delete a user
router.delete('/users/:id',
  param('id').isUUID(),
  validateRequest,
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { id } = req.params;
      await deleteUser(id);
      res.status(204).end();
    } catch (error) {
      next(error);
    }
  }
);

router.use(errorHandler);

export default router;
