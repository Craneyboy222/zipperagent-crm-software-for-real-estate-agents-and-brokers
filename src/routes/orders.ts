import express, { Request, Response, NextFunction } from 'express';
import { body, param, validationResult } from 'express-validator';
import { verifyToken } from '../middleware/auth';
import { authorizeRole } from '../middleware/authorize';
import { OrderController } from '../controllers/OrderController';
import { Role } from '../models/User';

const router = express.Router();

// Middleware for error handling
const handleErrors = (req: Request, res: Response, next: NextFunction) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }
    next();
};

// Order schema for Request Validation
const orderValidationRules = [
    body('productId').isInt().withMessage('Product ID must be an integer'),
    body('quantity').isInt({ gt: 0 }).withMessage('Quantity must be greater than 0'),
    body('price').isFloat({ gt: 0 }).withMessage('Price must be greater than 0')
];

// Get all orders
router.get('/', verifyToken, authorizeRole([Role.Admin, Role.User]), async (req: Request, res: Response) => {
    try {
        const orders = await OrderController.getAllOrders();
        res.status(200).json(orders);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Internal Server Error' });
    }
});

// Get order by ID
router.get('/:id', verifyToken, authorizeRole([Role.Admin, Role.User]), param('id').isInt(), handleErrors, async (req: Request, res: Response) => {
    try {
        const order = await OrderController.getOrderById(parseInt(req.params.id));
        if (!order) {
            return res.status(404).json({ message: 'Order not found' });
        }
        res.status(200).json(order);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Internal Server Error' });
    }
});

// Create a new order
router.post('/', verifyToken, authorizeRole([Role.User]), orderValidationRules, handleErrors, async (req: Request, res: Response) => {
    try {
        const { productId, quantity, price } = req.body;
        const newOrder = await OrderController.createOrder({ productId, quantity, price });
        res.status(201).json(newOrder);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Internal Server Error' });
    }
});

// Update an order
router.put('/:id', verifyToken, authorizeRole([Role.Admin, Role.User]), param('id').isInt(), orderValidationRules, handleErrors, async (req: Request, res: Response) => {
    try {
        const { productId, quantity, price } = req.body;
        const updatedOrder = await OrderController.updateOrder(parseInt(req.params.id), { productId, quantity, price });
        if (!updatedOrder) {
            return res.status(404).json({ message: 'Order not found' });
        }
        res.status(200).json(updatedOrder);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Internal Server Error' });
    }
});

// Delete an order
router.delete('/:id', verifyToken, authorizeRole([Role.Admin]), param('id').isInt(), handleErrors, async (req: Request, res: Response) => {
    try {
        const deleted = await OrderController.deleteOrder(parseInt(req.params.id));
        if (!deleted) {
            return res.status(404).json({ message: 'Order not found' });
        }
        res.status(204).send();
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Internal Server Error' });
    }
});

export default router;
