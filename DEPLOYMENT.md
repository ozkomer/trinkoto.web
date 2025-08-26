# 🚀 Trinkoto Deployment Guide

## 📋 Overview

This document details how to deploy the Trinkoto application to a production environment. Deployment will be done on Ubuntu Server using Docker.

## 🎯 Deployment Goals

- ✅ Multi-platform Docker image (AMD64/ARM64)
- ✅ PostgreSQL database integration
- ✅ Nginx reverse proxy
- ✅ SSL certificate (Let's Encrypt)
- ✅ Auto-restart and monitoring
- ✅ Backup and recovery plan

## 🖥️ Server Requirements

### Minimum System Requirements
- **CPU**: 2 vCPU
- **RAM**: 4GB
- **Storage**: 20GB SSD
- **OS**: Ubuntu 20.04 LTS or higher
- **Network**: Static IP address

### Recommended System Requirements
- **CPU**: 4 vCPU
- **RAM**: 8GB
- **Storage**: 50GB SSD
- **OS**: Ubuntu 22.04 LTS
- **Network**: Static IP + Domain name

## 🔧 Server Setup

### 1. Ubuntu Server Installation
```bash
# System update
sudo apt update && sudo apt upgrade -y

# Basic tools
sudo apt install -y curl wget git htop ufw
```

### 2. Docker Installation
```bash
# Add Docker repository
curl -fsSL https://download.docker.com/linux/ubuntu/gpg | sudo gpg --dearmor -o /usr/share/keyrings/docker-archive-keyring.gpg

echo "deb [arch=$(dpkg --print-architecture) signed-by=/usr/share/keyrings/docker-archive-keyring.gpg] https://download.docker.com/linux/ubuntu $(lsb_release -cs) stable" | sudo tee /etc/apt/sources.list.d/docker.list > /dev/null

# Install Docker
sudo apt update
sudo apt install -y docker-ce docker-ce-cli containerd.io docker-compose-plugin

# Add user to docker group
sudo usermod -aG docker $USER
newgrp docker
```

### 3. PostgreSQL Installation
```bash
# Install PostgreSQL
sudo apt install -y postgresql postgresql-contrib

# Start PostgreSQL service
sudo systemctl start postgresql
sudo systemctl enable postgresql

# Switch to PostgreSQL user
sudo -u postgres psql

# Create database and user
CREATE DATABASE trinkoto_db;
CREATE USER trinkoto_user WITH PASSWORD 'pantolon123500';
GRANT ALL PRIVILEGES ON DATABASE trinkoto_db TO trinkoto_user;
GRANT ALL PRIVILEGES ON SCHEMA public TO trinkoto_user;
\q

# PostgreSQL configuration
sudo nano /etc/postgresql/*/main/postgresql.conf
# listen_addresses = '*'

sudo nano /etc/postgresql/*/main/pg_hba.conf
# host    all             all             0.0.0.0/0               md5

# Restart PostgreSQL
sudo systemctl restart postgresql
```

### 4. Firewall Configuration
```bash
# Enable UFW
sudo ufw enable

# Open required ports
sudo ufw allow ssh
sudo ufw allow 80
sudo ufw allow 443
sudo ufw allow 5432

# Check firewall status
sudo ufw status
```

## 🐳 Docker Image Deployment

### 1. Local Multi-Platform Build
```bash
# Enable buildx
docker buildx create --use

# Multi-platform build
docker buildx build --platform linux/amd64,linux/arm64 -t trinkoto-app:latest --load .

# Export image
docker save trinkoto-app:latest -o trinkoto-app.tar
```

### 2. Transfer to Server
```bash
# Transfer from local to server
scp trinkoto-app.tar root@SERVER_IP:/tmp/
scp docker-compose.yml root@SERVER_IP:/tmp/
scp nginx.conf root@SERVER_IP:/tmp/
```

### 3. Import and Run on Server
```bash
# On server
cd /tmp

# Remove old image (if exists)
docker rmi trinkoto-app:latest

# Import new image
docker load -i trinkoto-app.tar

# Check if image is loaded
docker images | grep trinkoto

# Run with Docker Compose
docker-compose up -d
```

## 🌐 Nginx Configuration

### 1. Nginx Config File
```nginx
events {
    worker_connections 1024;
}

http {
    upstream app {
        server app:3000;
    }

    server {
        listen 80;
        server_name your-domain.com;
        
        location / {
            proxy_pass http://app;
            proxy_set_header Host $host;
            proxy_set_header X-Real-IP $remote_addr;
            proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
            proxy_set_header X-Forwarded-Proto $scheme;
        }
    }
}
```

### 2. SSL Certificate (Let's Encrypt)
```bash
# Install Certbot
sudo apt install -y certbot python3-certbot-nginx

# Get SSL certificate
sudo certbot --nginx -d your-domain.com

# Auto-renewal
sudo crontab -e
# 0 12 * * * /usr/bin/certbot renew --quiet
```

## 🔍 Monitoring and Logs

### 1. Container Status Check
```bash
# Container status
docker-compose ps

# View logs
docker-compose logs app
docker-compose logs nginx

# Real-time log tracking
docker-compose logs -f app
```

### 2. System Monitoring
```bash
# System resources
htop
free -h
df -h

# Docker disk usage
docker system df
docker system prune -a
```

## 📊 Backup and Recovery

### 1. Database Backup
```bash
# Automatic backup script
#!/bin/bash
BACKUP_DIR="/backup/database"
DATE=$(date +%Y%m%d_%H%M%S)
DB_NAME="trinkoto_db"
DB_USER="trinkoto_user"

mkdir -p $BACKUP_DIR
pg_dump -U $DB_USER -h localhost $DB_NAME > $BACKUP_DIR/backup_$DATE.sql

# Delete backups older than 7 days
find $BACKUP_DIR -name "backup_*.sql" -mtime +7 -delete
```

### 2. Application Backup
```bash
# Docker volumes backup
docker run --rm -v trinkoto_next_data:/data -v $(pwd):/backup alpine tar czf /backup/app_data_$(date +%Y%m%d).tar.gz -C /data .

# Environment variables backup
cp /tmp/.env /backup/env_$(date +%Y%m%d)
```

## 🚨 Troubleshooting

### Common Issues and Solutions

#### 1. Container Won't Start
```bash
# Check logs
docker-compose logs app

# Restart container
docker-compose restart app

# Rebuild image
docker-compose down
docker-compose up -d --build
```

#### 2. Database Connection Error
```bash
# PostgreSQL service status
sudo systemctl status postgresql

# Test database connection
psql -h localhost -U trinkoto_user -d trinkoto_db

# Check firewall
sudo ufw status
```

#### 3. Port Conflict
```bash
# Check port usage
sudo netstat -tlnp | grep :3000
sudo netstat -tlnp | grep :80

# Stop conflicting services
sudo systemctl stop nginx
sudo systemctl disable nginx
```

#### 4. Insufficient Disk Space
```bash
# Disk usage
df -h

# Docker cleanup
docker system prune -a
docker volume prune

# Clean log files
sudo journalctl --vacuum-time=7d
```

## 📈 Performance Optimization

### 1. Nginx Optimization
```nginx
# nginx.conf
worker_processes auto;
worker_connections 1024;
keepalive_timeout 65;
gzip on;
gzip_types text/plain text/css application/json application/javascript;
```

### 2. Docker Optimization
```yaml
# docker-compose.yml
services:
  app:
    restart: unless-stopped
    deploy:
      resources:
        limits:
          memory: 2G
        reservations:
          memory: 1G
```

### 3. Database Optimization
```sql
-- PostgreSQL optimizations
ALTER SYSTEM SET shared_buffers = '256MB';
ALTER SYSTEM SET effective_cache_size = '1GB';
ALTER SYSTEM SET maintenance_work_mem = '64MB';
SELECT pg_reload_conf();
```

## 🔄 CI/CD Pipeline

### 1. GitHub Actions Workflow
```yaml
name: Deploy to Production

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - name: Build Docker image
        run: |
          docker buildx build --platform linux/amd64 -t trinkoto-app:${{ github.sha }} .
      - name: Deploy to server
        run: |
          # Deployment script
```

### 2. Automated Deployment Script
```bash
#!/bin/bash
# deploy.sh

echo "🚀 Starting deployment..."

# Pull latest changes
git pull origin main

# Build new image
docker buildx build --platform linux/amd64 -t trinkoto-app:latest --load .

# Stop containers
docker-compose down

# Start containers with new image
docker-compose up -d

# Health check
sleep 10
curl -f http://localhost:3000/api/health || exit 1

echo "✅ Deployment completed successfully!"
```

## 📋 Deployment Checklist

### Pre-Deployment
- [ ] Server security updates
- [ ] Database backup
- [ ] Environment variables check
- [ ] SSL certificate validity
- [ ] Disk space check

### Deployment
- [ ] Docker image build
- [ ] Image transfer and import
- [ ] Container restart
- [ ] Health check
- [ ] API endpoint tests

### Post-Deployment
- [ ] Log monitoring
- [ ] Performance metrics
- [ ] Error rate check
- [ ] User acceptance test
- [ ] Backup verification

## 🎯 Next Steps

### Short Term (1-2 weeks)
- [ ] Monitoring dashboard setup
- [ ] Automated backup system
- [ ] Error alerting system
- [ ] Performance testing

### Medium Term (1-2 months)
- [ ] Load balancer setup
- [ ] CDN integration
- [ ] Database clustering
- [ ] Auto-scaling

### Long Term (3-6 months)
- [ ] Multi-region deployment
- [ ] Blue-green deployment
- [ ] Chaos engineering
- [ ] Disaster recovery plan

---

**Last Updated**: August 26, 2025  
**Version**: 1.0.0  
**Status**: Production Ready 🚀
