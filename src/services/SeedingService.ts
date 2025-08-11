import { DatabaseService } from './DatabaseService';

export class SeedingService {
  private dbService: DatabaseService;

  constructor() {
    this.dbService = new DatabaseService();
  }

  public async seed(): Promise<void> {
    const seedData = [
      {
        table: 'Users',
        rows: [
          { name: 'Admin User', email: 'admin@example.com', password: 'securepassword', role: 'admin' }
        ]
      },
      // additional seed data...
    ];

    for (const data of seedData) {
      for (const row of data.rows) {
        const columns = Object.keys(row).join(', ');
        const values = Object.values(row);
        const placeholders = values.map((_, idx) => `$${idx + 1}`).join(', ');
        const sql = `INSERT INTO ${data.table} (${columns}) VALUES (${placeholders})`;
        try {
          await this.dbService.query(sql, values);
          console.log(`Seed data for table ${data.table} inserted successfully.`);
        } catch (err) {
          console.error(`Error inserting seed data for table ${data.table}:`, err);
          throw err;
        }
      }
    }
  }
}