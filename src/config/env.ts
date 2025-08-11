export const ENVIRONMENT = process.env.NODE_ENV || 'development';
export const PORT = process.env.PORT || 3000;
export const DATABASE_URL = process.env.DATABASE_URL || 'postgres://user:password@localhost:5432/realty_db';
export const JWT_SECRET = process.env.JWT_SECRET || 'your-secure-jwt-secret';
export const AWS_ACCESS_KEY_ID = process.env.AWS_ACCESS_KEY_ID || 'your-access-key-id';
export const AWS_SECRET_ACCESS_KEY = process.env.AWS_SECRET_ACCESS_KEY || 'your-secret-access-key';