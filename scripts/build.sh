#!/bin/bash

# Build script

# Clean previous builds
rm -rf dist

# Build frontend
cd frontend
npm run build
cd ..

# Build backend
cd backend
npm run build
cd ..

# Build Docker containers
docker-compose build

echo "Build completed successfully."