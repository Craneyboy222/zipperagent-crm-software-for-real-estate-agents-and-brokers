import { Request, Response, NextFunction } from 'express';
import { Analytics } from '../models/Analytics';
import { logger } from '../utils/logger';

class AnalyticsService {
  async trackEvent(event: string, data: object) {
    try {
      await Analytics.create({ event, data });
    } catch (error) {
      logger.error('Error tracking event', error);
    }
  }

  async getAnalyticsData(req: Request, res: Response, next: NextFunction) {
    try {
      const analyticsData = await Analytics.findAll();
      res.json(analyticsData);
    } catch (error) {
      logger.error('Error fetching analytics data', error);
      next(error);
    }
  }
}

export const analyticsService = new AnalyticsService();