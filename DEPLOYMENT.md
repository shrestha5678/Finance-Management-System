# Finance Manager - Deployment Guide

This document provides instructions for deploying the Finance Manager application in different environments.

## Table of Contents

- [Prerequisites](#prerequisites)
- [Local Deployment](#local-deployment)
- [Development Environment](#development-environment)
- [Production Environment](#production-environment)
- [Docker Deployment](#docker-deployment)
- [Cloud Deployment](#cloud-deployment)
- [Continuous Integration/Continuous Deployment](#continuous-integrationcontinuous-deployment)
- [Monitoring and Maintenance](#monitoring-and-maintenance)

## Prerequisites

Before deploying the Finance Manager application, ensure you have the following:

- Node.js (v14.0.0 or higher)
- npm (v6.0.0 or higher)
- Git
- API keys for external services:
  - Alpha Vantage API key for stock data
  - OpenAI API key for AI advisor

## Local Deployment

### Clone the Repository

```bash
git clone https://github.com/yourusername/Finance_Manager.git
cd Finance_Manager
```

### Backend Setup

1. Navigate to the server directory:

```bash
cd server
```

2. Install dependencies:

```bash
npm install
```

3. Create a `.env` file in the server directory with the following variables:

```
PORT=5001
STOCK_API_KEY=your_alpha_vantage_api_key
OPENAI_API_KEY=your_openai_api_key
```

4. Start the server:

```bash
npm run dev  # For development with nodemon
# OR
npm start     # For production
```

### Frontend Setup

1. Navigate to the client directory:

```bash
cd ../client
```

2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm run dev
```

4. For production build:

```bash
npm run build
```

## Development Environment

For a dedicated development environment, follow these additional steps:

1. Configure the frontend to use the development API URL:

```javascript
// In client/src/axiosConfig.js or similar
const API_URL = process.env.NODE_ENV === 'development' 
  ? 'http://localhost:5001/api' 
  : 'https://dev-api.yourapp.com/api';
```

2. Set up environment-specific `.env` files:

```bash
# .env.development
PORT=5001
STOCK_API_KEY=your_dev_alpha_vantage_api_key
OPENAI_API_KEY=your_dev_openai_api_key
```

## Production Environment

### Backend Deployment

1. Set up a production server (e.g., AWS EC2, DigitalOcean Droplet, Heroku)

2. Install Node.js and npm on the server

3. Clone the repository and navigate to the server directory

4. Install production dependencies:

```bash
npm install --production
```

5. Create a `.env` file with production values:

```
PORT=5001
NODE_ENV=production
STOCK_API_KEY=your_production_alpha_vantage_api_key
OPENAI_API_KEY=your_production_openai_api_key
```

6. Set up a process manager like PM2:

```bash
npm install -g pm2
pm2 start server.js --name "finance-manager-api"
pm2 save
pm2 startup
```

7. Set up Nginx as a reverse proxy (optional but recommended):

```nginx
server {
    listen 80;
    server_name api.yourapp.com;

    location / {
        proxy_pass http://localhost:5001;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

### Frontend Deployment

1. Build the production version of the frontend:

```bash
cd client
npm run build
```

2. Deploy the contents of the `dist` directory to a static hosting service (e.g., Netlify, Vercel, AWS S3 + CloudFront)

3. Configure the production API URL:

```javascript
// In client/src/axiosConfig.js or similar
const API_URL = process.env.NODE_ENV === 'production' 
  ? 'https://api.yourapp.com/api' 
  : 'http://localhost:5001/api';
```

## Docker Deployment

### Docker Setup

1. Create a `Dockerfile` for the backend in the server directory:

```dockerfile
FROM node:14-alpine

WORKDIR /app

COPY package*.json ./

RUN npm install --production

COPY . .

EXPOSE 5001

CMD ["node", "server.js"]
```

2. Create a `Dockerfile` for the frontend in the client directory:

```dockerfile
# Build stage
FROM node:14-alpine as build

WORKDIR /app

COPY package*.json ./

RUN npm install

COPY . .

RUN npm run build

# Production stage
FROM nginx:alpine

COPY --from=build /app/dist /usr/share/nginx/html

COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
```

3. Create a `docker-compose.yml` file in the root directory:

```yaml
version: '3'

services:
  api:
    build: ./server
    ports:
      - "5001:5001"
    environment:
      - PORT=5001
      - NODE_ENV=production
      - STOCK_API_KEY=${STOCK_API_KEY}
      - OPENAI_API_KEY=${OPENAI_API_KEY}
    restart: always

  client:
    build: ./client
    ports:
      - "80:80"
    depends_on:
      - api
    restart: always
```

4. Build and run the Docker containers:

```bash
docker-compose up -d
```

## Cloud Deployment

### AWS Deployment

1. **Backend**: Deploy to AWS Elastic Beanstalk or EC2
2. **Frontend**: Deploy to S3 + CloudFront
3. **Database** (if added in the future): Use RDS or DynamoDB

### Heroku Deployment

1. Create a `Procfile` in the server directory:

```
web: node server.js
```

2. Deploy the backend to Heroku:

```bash
heroku create finance-manager-api
git subtree push --prefix server heroku main
```

3. Set environment variables in Heroku:

```bash
heroku config:set STOCK_API_KEY=your_api_key OPENAI_API_KEY=your_api_key
```

4. Deploy the frontend to Netlify or Vercel

## Continuous Integration/Continuous Deployment

### GitHub Actions

1. Create a `.github/workflows/ci-cd.yml` file:

```yaml
name: CI/CD Pipeline

on:
  push:
    branches: [ main ]
  pull_request:
    branches: [ main ]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
    - uses: actions/checkout@v2
    - name: Use Node.js
      uses: actions/setup-node@v2
      with:
        node-version: '14'
    - name: Install server dependencies
      run: cd server && npm install
    - name: Install client dependencies
      run: cd client && npm install
    - name: Build client
      run: cd client && npm run build

  deploy:
    needs: test
    if: github.ref == 'refs/heads/main'
    runs-on: ubuntu-latest
    steps:
    - uses: actions/checkout@v2
    # Add deployment steps for your hosting platform
```

## Monitoring and Maintenance

### Logging

1. Implement logging with Winston or similar:

```javascript
// In server/utils/logger.js
const winston = require('winston');

const logger = winston.createLogger({
  level: 'info',
  format: winston.format.json(),
  defaultMeta: { service: 'finance-manager-api' },
  transports: [
    new winston.transports.File({ filename: 'error.log', level: 'error' }),
    new winston.transports.File({ filename: 'combined.log' }),
  ],
});

if (process.env.NODE_ENV !== 'production') {
  logger.add(new winston.transports.Console({
    format: winston.format.simple(),
  }));
}

module.exports = logger;
```

### Health Checks

1. Add a health check endpoint to the API:

```javascript
// In server/routes/healthRoutes.js
const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
  res.status(200).json({
    status: 'UP',
    timestamp: new Date().toISOString(),
    uptime: process.uptime()
  });
});

module.exports = router;
```

### Backup Strategy

When implementing a database:

1. Set up regular automated backups
2. Implement a retention policy
3. Test backup restoration periodically

### Update Strategy

1. Follow semantic versioning for releases
2. Maintain a changelog
3. Implement a blue-green deployment strategy for zero-downtime updates

## Conclusion

This deployment guide covers the basics of deploying the Finance Manager application in various environments. As the application evolves, additional deployment considerations may arise, such as database setup, authentication services, and more sophisticated scaling strategies.