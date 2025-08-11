import { Request, Response, NextFunction } from 'express';
import { Product } from '../models/Product';
import { validationResult } from 'express-validator';
import { NotFoundError, BadRequestError, InternalServerError } from '../errors';

class ProductService {
  // Fetch all products
  async getProducts(req: Request, res: Response, next: NextFunction) {
    try {
      const products = await Product.findAll();
      res.json(products);
    } catch (error) {
      next(new InternalServerError('Error fetching products', error));
    }
  }

  // Add a new product
  async addProduct(req: Request, res: Response, next: NextFunction) {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return next(new BadRequestError('Invalid input data', errors.array()));
    }

    try {
      const { name, price, category } = req.body;
      const product = await Product.create({ name, price, category });
      res.status(201).json(product);
    } catch (error) {
      next(new InternalServerError('Error adding product', error));
    }
  }

  // Update a product
  async updateProduct(req: Request, res: Response, next: NextFunction) {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return next(new BadRequestError('Invalid input data', errors.array()));
    }

    try {
      const { id } = req.params;
      const { name, price, category } = req.body;
      const product = await Product.findByPk(id);

      if (!product) {
        return next(new NotFoundError('Product not found'));
      }

      product.name = name;
      product.price = price;
      product.category = category;
      await product.save();

      res.json(product);
    } catch (error) {
      next(new InternalServerError('Error updating product', error));
    }
  }

  // Delete a product
  async deleteProduct(req: Request, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;
      const product = await Product.findByPk(id);

      if (!product) {
        return next(new NotFoundError('Product not found'));
      }

      await product.destroy();
      res.status(204).send();
    } catch (error) {
      next(new InternalServerError('Error deleting product', error));
    }
  }
}

export default new ProductService();