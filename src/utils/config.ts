/* Configuration */

export const config = {
  jwtSecret: process.env.JWT_SECRET || 'your_secret_key',
  databaseUrl: process.env.DATABASE_URL || 'postgresql://localhost/yourdb',
  aws: {
    accessKeyId: process.env.AWS_ACCESS_KEY_ID || '',
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY || '',
    region: process.env.AWS_REGION || 'us-east-1'
  }
};
