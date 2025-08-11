import * as Joi from 'joi';

export const userSchema = Joi.object({
  name: Joi.string().min(3).max(30).required(),
  email: Joi.string().email().required(),
  password: Joi.string().min(8).required(),
  role: Joi.string().valid('admin', 'user').required()
});

export const propertySchema = Joi.object({
  address: Joi.string().required(),
  price: Joi.number().positive().required(),
  realtor_id: Joi.number().integer().required(),
  status: Joi.string().valid('available', 'sold').required()
});

// Additional validation schemas...