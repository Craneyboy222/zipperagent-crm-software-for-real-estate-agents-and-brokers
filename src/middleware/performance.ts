import { Request, Response, NextFunction } from 'express';
import { cacheData, getCachedData } from '../services/cache';

export const apiCache = (ttl: number) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    const key = req.originalUrl;
    const cachedResponse = await getCachedData(key);
    if (cachedResponse) {
      return res.json(cachedResponse);
    }
    res.sendResponse = res.json;
    res.json = (body) => {
      cacheData(key, body, ttl);
      return res.sendResponse(body);
    };
    next();
  };
};

export const logPerformanceMetrics = (req: Request, res: Response, next: NextFunction) => {
  const startHrTime = process.hrtime();
  res.on('finish', () => {
    const elapsedHrTime = process.hrtime(startHrTime);
    const elapsedTimeInMs = elapsedHrTime[0] * 1000 + elapsedHrTime[1] / 1e6;
    console.log(`Request to ${req.path} took ${elapsedTimeInMs}ms`);
  });
  next();
};