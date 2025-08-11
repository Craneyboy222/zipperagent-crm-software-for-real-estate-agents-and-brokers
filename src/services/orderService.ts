import { Request, Response, NextFunction } from 'express';
import { Order } from '../models/order';
import { validateOrder, validateOrderId } from '../validators/orderValidator';
import { authenticateUser } from '../middlewares/authentication';
import { authorizeUser } from '../middlewares/authorization';
import { logger } from '../utils/logger';
import { ErrorHandler } from '../utils/errorHandler';

class OrderService {

  // Fetch all orders
  public async getOrders(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      authenticateUser(req);
      authorizeUser(req, 'admin');
      const orders = await Order.findAll();
      res.status(200).json(orders);
    } catch (error) {
      logger.error(`Failed to get orders: ${error.message}`);
      next(new ErrorHandler(500, 'Failed to get orders'));
    }
  }

  // Fetch an order by ID
  public async getOrderById(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      authenticateUser(req);
      authorizeUser(req, 'admin');
      const { error } = validateOrderId(req.params.id);
      if (error) {
        throw new ErrorHandler(400, error.details[0].message);
      }
      const order = await Order.findByPk(req.params.id);
      if (!order) {
        throw new ErrorHandler(404, 'Order not found');
      }
      res.status(200).json(order);
    } catch (error) {
      logger.error(`Failed to get order: ${error.message}`);
      next(error);
    }
  }

  // Create a new order
  public async createOrder(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      authenticateUser(req);
      authorizeUser(req, 'user');
      const { error } = validateOrder(req.body);
      if (error) {
        throw new ErrorHandler(400, error.details[0].message);
      }
      const order = await Order.create(req.body);
      res.status(201).json(order);
    } catch (error) {
      logger.error(`Failed to create order: ${error.message}`);
      next(error);
    }
  }

  // Update an order
  public async updateOrder(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      authenticateUser(req);
      authorizeUser(req, 'user');
      const { error } = validateOrderId(req.params.id);
      if (error) {
        throw new ErrorHandler(400, error.details[0].message);
      }
      const order = await Order.findByPk(req.params.id);
      if (!order) {
        throw new ErrorHandler(404, 'Order not found');
      }
      await order.update(req.body);
      res.status(200).json(order);
    } catch (error) {
      logger.error(`Failed to update order: ${error.message}`);
      next(error);
    }
  }

  // Delete an order
  public async deleteOrder(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      authenticateUser(req);
      authorizeUser(req, 'admin');
      const { error } = validateOrderId(req.params.id);
      if (error) {
        throw new ErrorHandler(400, error.details[0].message);
      }
      const order = await Order.findByPk(req.params.id);
      if (!order) {
        throw new ErrorHandler(404, 'Order not found');
      }
      await order.destroy();
      res.status(204).send();
    } catch (error) {
      logger.error(`Failed to delete order: ${error.message}`);
      next(error);
    }
  }
}

export const orderService = new OrderService();
