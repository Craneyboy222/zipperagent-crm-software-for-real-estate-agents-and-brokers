/* Backup configuration */
export const BACKUP_CONFIG = {
  frequency: 'daily',
  time: '02:00',
  retentionPeriod: '30d',
  storageLocation: 's3://enterprise-backups',
  encryption: true,
  encryptionKey: process.env.BACKUP_ENCRYPTION_KEY,
  notificationEmail: 'admin@example.com'
};