/* Analytics utilities */

import winston from 'winston';

const logger = winston.createLogger({
  level: 'info',
  format: winston.format.json(),
  transports: [
    new winston.transports.File({ filename: 'analytics.log' })
  ]
});

export function trackEvent(event: string, properties: Record<string, any>): void {
  logger.info({ event, properties, timestamp: new Date().toISOString() });
}

export function logError(error: Error): void {
  logger.error({ message: error.message, stack: error.stack, timestamp: new Date().toISOString() });
}
