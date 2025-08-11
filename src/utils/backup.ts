import { exec } from 'child_process';
import path from 'path';
import fs from 'fs';

const backupDatabase = () => {
  const backupPath = path.join(__dirname, '../../backups');
  if (!fs.existsSync(backupPath)) {
    fs.mkdirSync(backupPath);
  }
  const filePath = path.join(backupPath, `backup-${Date.now()}.sql`);
  exec(`pg_dump ${process.env.DB_NAME} -U ${process.env.DB_USER} > ${filePath}`, (err, stdout, stderr) => {
    if (err) {
      console.error('Backup failed', err);
      return;
    }
    console.log('Backup successful', filePath);
  });
};

export default backupDatabase;