#!/bin/bash

# Database migration script

# Run migrations using Sequelize CLI
npx sequelize-cli db:migrate

echo "Database migrations completed successfully."