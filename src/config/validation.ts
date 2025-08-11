import { body, param } from 'express-validator';

export const userValidationRules = [
  body('email').isEmail().withMessage('Enter a valid email address'),
  body('password').isLength({ min: 8 }).withMessage('Password must be at least 8 characters long')
];

export const propertyValidationRules = [
  body('address').notEmpty().withMessage('Address is required'),
  body('price').isNumeric().withMessage('Price must be a number')
];