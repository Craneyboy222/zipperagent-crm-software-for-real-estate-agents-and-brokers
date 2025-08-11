import { writeFileSync } from 'fs';
import { join } from 'path';

const logFilePath = join(__dirname, '../../logs/audit.log');

export const logSecurityEvent = (event: string) => {
    const timestamp = new Date().toISOString();
    const logEntry = `${timestamp} - ${event}\n`;
    writeFileSync(logFilePath, logEntry, { flag: 'a' });
};