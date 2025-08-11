import express, { Request, Response, NextFunction } from 'express';
import { body, param, validationResult } from 'express-validator';
import { authenticate, authorize } from '../middleware/authMiddleware';
import ProductService from '../services/productService';
import { logger } from '../utils/logger';

const router = express.Router();

// Create a new product
router.post('/',
  authenticate,
  authorize(['admin', 'product_manager']),
  [
    body('name').isString().notEmpty(),
    body('price').isFloat({ gt: 0 }),
    body('description').isString(),
    body('features').isArray()
  ],
  async (req: Request, res: Response, next: NextFunction) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    try {
      const product = await ProductService.createProduct(req.body);
      res.status(201).json(product);
    } catch (error) {
      logger.error(error);
      next(error);
    }
});

// Get all products
router.get('/', authenticate, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const products = await ProductService.getAllProducts();
    res.json(products);
  } catch (error) {
    logger.error(error);
    next(error);
  }
});

// Get a specific product by ID
router.get('/:id',
  authenticate,
  [param('id').isUUID()],
  async (req: Request, res: Response, next: NextFunction) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    try {
      const product = await ProductService.getProductById(req.params.id);
      if (!product) {
        return res.status(404).json({ message: 'Product not found' });
      }
      res.json(product);
    } catch (error) {
      logger.error(error);
      next(error);
    }
});

// Update a product
router.put('/:id',
  authenticate,
  authorize(['admin', 'product_manager']),
  [
    param('id').isUUID(),
    body('name').optional().isString(),
    body('price').optional().isFloat({ gt: 0 }),
    body('description').optional().isString(),
    body('features').optional().isArray()
  ],
  async (req: Request, res: Response, next: NextFunction) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    try {
      const product = await ProductService.updateProduct(req.params.id, req.body);
      if (!product) {
        return res.status(404).json({ message: 'Product not found' });
      }
      res.json(product);
    } catch (error) {
      logger.error(error);
      next(error);
    }
});

// Delete a product
router.delete('/:id',
  authenticate,
  authorize(['admin']),
  [param('id').isUUID()],
  async (req: Request, res: Response, next: NextFunction) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    try {
      const success = await ProductService.deleteProduct(req.params.id);
      if (!success) {
        return res.status(404).json({ message: 'Product not found' });
      }
      res.status(204).send();
    } catch (error) {
      logger.error(error);
      next(error);
    }
});

export default router;
