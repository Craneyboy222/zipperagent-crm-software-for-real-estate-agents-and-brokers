/* Event configuration */
export const EVENT_CONFIG = {
  maxListeners: 50,
  logLevel: 'info',
  logFile: '/var/logs/application-events.log',
  errorHandler: (error: Error) => {
    console.error('Event Error:', error);
  },
  eventTypes: ['USER_REGISTERED', 'PROPERTY_ADDED', 'LEAD_CREATED', 'CAMPAIGN_LAUNCHED', 'NEWSLETTER_SENT', 'DEMO_SCHEDULED']
};