#!/bin/bash

# Deployment script

# Build Docker containers
docker-compose build

# Push images to Docker registry
docker-compose push

# Deploy to Kubernetes
kubectl apply -f k8s/

# Check deployment status
kubectl rollout status deployment/myapp-deployment

echo "Deployment completed successfully."