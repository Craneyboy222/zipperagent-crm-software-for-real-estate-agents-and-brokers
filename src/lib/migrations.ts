export const migrations = [
  {
    name: 'create_users_table',
    sql: `
      CREATE TABLE IF NOT EXISTS Users (
        id SERIAL PRIMARY KEY,
        name VARCHAR(100),
        email VARCHAR(100) UNIQUE NOT NULL,
        password VARCHAR(255) NOT NULL,
        role VARCHAR(50) NOT NULL
      )
    `
  },
  {
    name: 'create_properties_table',
    sql: `
      CREATE TABLE IF NOT EXISTS Properties (
        id SERIAL PRIMARY KEY,
        address VARCHAR(255) NOT NULL,
        price NUMERIC NOT NULL,
        realtor_id INTEGER REFERENCES Users(id),
        status VARCHAR(50) NOT NULL
      )
    `
  }
  // Additional migrations...
];