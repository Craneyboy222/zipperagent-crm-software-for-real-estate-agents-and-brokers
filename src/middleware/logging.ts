import { Request, Response, NextFunction } from 'express';
import morgan from 'morgan';

const logger = morgan('combined');

function loggingMiddleware(req: Request, res: Response, next: NextFunction) {
  logger(req, res, next);
}

export default loggingMiddleware;