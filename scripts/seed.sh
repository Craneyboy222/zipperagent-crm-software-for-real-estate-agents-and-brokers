#!/bin/bash

# Database seeding script

# Run seeds using Sequelize CLI
npx sequelize-cli db:seed:all

echo "Database seeding completed successfully."