#!/bin/bash

# Setup script for environment

# Update packages
sudo apt-get update -y

# Install Docker and Docker Compose
sudo apt-get install -y docker.io docker-compose

# Install Node.js and npm
curl -sL https://deb.nodesource.com/setup_14.x | sudo -E bash -
sudo apt-get install -y nodejs

# Install PostgreSQL
sudo apt-get install -y postgresql postgresql-contrib

# Install required npm packages
echo "Installing npm packages..."
npm install

# Setup environment variables
cp .env.example .env

# Start Docker containers
docker-compose up -d

# Run database migrations
./scripts/migrate.sh

# Seed the database
./scripts/seed.sh

echo "Setup completed successfully."