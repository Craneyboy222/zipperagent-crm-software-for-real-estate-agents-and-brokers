import { exec } from 'child_process';

export class BackupService {
  public async backup(): Promise<void> {
    const backupCommand = `pg_dump ${process.env.DATABASE_URL} > ./backups/backup.sql`;
    exec(backupCommand, (error, stdout, stderr) => {
      if (error) {
        console.error('Backup failed:', stderr);
        throw error;
      }
      console.log('Backup completed successfully:', stdout);
    });
  }

  public async restore(): Promise<void> {
    const restoreCommand = `psql ${process.env.DATABASE_URL} < ./backups/backup.sql`;
    exec(restoreCommand, (error, stdout, stderr) => {
      if (error) {
        console.error('Restore failed:', stderr);
        throw error;
      }
      console.log('Restore completed successfully:', stdout);
    });
  }
}