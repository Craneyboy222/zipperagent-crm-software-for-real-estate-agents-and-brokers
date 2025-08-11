import { DatabaseService } from './DatabaseService';
import { migrations } from '../lib/migrations';

export class MigrationService {
  private dbService: DatabaseService;

  constructor() {
    this.dbService = new DatabaseService();
  }

  public async migrate(): Promise<void> {
    for (const migration of migrations) {
      try {
        await this.dbService.query(migration.sql);
        console.log(`Migration ${migration.name} applied successfully.`);
      } catch (err) {
        console.error(`Error applying migration ${migration.name}:`, err);
        throw err;
      }
    }
  }
}