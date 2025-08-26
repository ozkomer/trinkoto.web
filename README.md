# Trinkoto - Car Rental Platform

## 📋 Project Overview

Trinkoto is a modern car rental platform built with Next.js 14, TypeScript, Prisma ORM, and PostgreSQL. It features Docker containerization for production-ready deployment.

## 🚀 Technologies

- **Frontend**: Next.js 14 (App Router), TypeScript, React
- **Backend**: Next.js API Routes, Prisma ORM
- **Database**: PostgreSQL
- **Containerization**: Docker, Docker Compose
- **Deployment**: Multi-platform Docker images, Ubuntu Server
- **Styling**: CSS Modules, Responsive Design

## 📁 Project Structure

```
trinkoto_next/
├── app/                    # Next.js 14 App Router
│   ├── api/               # API Routes
│   │   ├── cars/          # Car management API
│   │   ├── users/         # User management API
│   │   ├── bookings/      # Booking management API
│   │   ├── price-calculations/ # Price calculation API
│   │   └── ...            # Other API endpoints
│   ├── admin/             # Admin panel
│   ├── login/             # Login page
│   └── ...                # Other pages
├── components/             # React components
│   ├── layout/            # Layout components
│   ├── sections/          # Page sections
│   └── elements/          # UI elements
├── lib/                    # Helper libraries
│   ├── database.ts        # Prisma client
│   └── carDataPlus.ts     # CarDataPlus API integration
├── prisma/                 # Database schema and migrations
│   └── schema.prisma      # Prisma schema
├── public/                 # Static files
├── Dockerfile              # Docker image build
├── docker-compose.yml      # Docker Compose configuration
└── nginx.conf              # Nginx reverse proxy configuration
```

## 🗄️ Database Schema

### Main Tables

- **cars**: Car information (brand, model, price, features)
- **users**: User information (admin and regular users)
- **bookings**: Booking information (dates, price, status)
- **reviews**: User reviews
- **price_calculations**: Car price calculations

### Relationships

- Users can make multiple bookings
- Cars can have multiple bookings
- Users can review cars

## 🚀 Setup and Running

### Requirements

- Node.js 18+
- PostgreSQL 12+
- Docker & Docker Compose

### Local Development

1. **Clone the repository:**
```bash
git clone <repository-url>
cd trinkoto_next
```

2. **Install dependencies:**
```bash
npm install
```

3. **Set up environment variables:**
```bash
cp .env.example .env
# Edit .env file
```

4. **Prepare database:**
```bash
npx prisma generate
npx prisma db push
```

5. **Run the application:**
```bash
npm run dev
```

### Docker Production

1. **Build Docker image:**
```bash
docker build -t trinkoto-app:latest .
```

2. **Run with Docker Compose:**
```bash
docker-compose up -d
```

3. **Multi-platform build (AMD64/ARM64):**
```bash
docker buildx build --platform linux/amd64,linux/arm64 -t trinkoto-app:latest --load .
```

## 🌐 API Endpoints

### Car Management
- `GET /api/cars` - Car list
- `POST /api/cars` - Add new car
- `GET /api/cars/[id]` - Car details
- `PUT /api/cars/[id]` - Update car
- `DELETE /api/cars/[id]` - Delete car

### User Management
- `GET /api/users` - User list
- `POST /api/users` - Add new user
- `GET /api/users/[id]` - User details

### Booking Management
- `GET /api/bookings` - Booking list
- `POST /api/bookings` - Create new booking

### Price Calculation
- `GET /api/price-calculations` - Price calculation list
- `POST /api/price-calculations` - Create new price calculation

## 🔐 Security

### Admin Panel Protection
- Server-side authentication with middleware
- Cookie-based session management
- Client-side authentication checks

### API Security
- Input validation
- SQL injection protection (Prisma ORM)
- Rate limiting (future implementation)

## 🐳 Docker Deployment

### Production Build
```bash
# Multi-platform build
docker buildx build --platform linux/amd64,linux/arm64 -t trinkoto-app:latest --load .

# Export image
docker save trinkoto-app:latest -o trinkoto-app.tar

# Transfer to server
scp trinkoto-app.tar user@server:/path/
```

### Running on Server
```bash
# Import image
docker load -i trinkoto-app.tar

# Run with Docker Compose
docker-compose up -d
```

## 📊 Environment Variables

```env
# Database
DATABASE_URL=postgresql://user:password@host:port/database

# CarDataPlus API
CARDATA_PLUS_API_BASE_URL=https://api.cardataplus.com/v1
CARDATA_PLUS_API_KEY=your-api-key

# Next.js
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_METADATA_BASE=http://localhost:3000
NODE_ENV=production
```

## 🔧 Development Commands

```bash
# Development
npm run dev              # Development server
npm run build           # Production build
npm run start           # Production server
npm run lint            # ESLint check

# Database
npx prisma generate     # Generate Prisma client
npx prisma db push      # Push schema to database
npx prisma db pull      # Pull schema from database
npx prisma studio       # Database GUI

# Docker
docker-compose up -d    # Start containers
docker-compose down     # Stop containers
docker-compose logs     # View logs
```

## 🚀 Deployment Checklist

### Server Preparation
- [ ] Ubuntu Server installation
- [ ] Docker & Docker Compose installation
- [ ] PostgreSQL installation and configuration
- [ ] Firewall settings (ports 80, 3000, 5432)
- [ ] SSL certificate (Let's Encrypt)

### Application Deployment
- [ ] Docker image build
- [ ] Environment variables setup
- [ ] Database migration
- [ ] Nginx reverse proxy configuration
- [ ] Health check and monitoring

## 📝 Notes

### Key Features
- **Multi-platform Docker support**: AMD64 and ARM64 architectures
- **Prisma ORM**: Type-safe database operations
- **Next.js 14**: Modern React framework with App Router
- **Responsive Design**: Mobile-first approach
- **Admin Panel**: Secure management interface

### Known Issues
- Login page redirection issue (not resolved)
- Footer visible on login page (not resolved)

### Future Improvements
- [ ] User authentication system
- [ ] Payment gateway integration
- [ ] Email notification system
- [ ] Advanced search and filtering
- [ ] Mobile app (React Native)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 📞 Contact

- **Project Owner**: Trinkoto Team
- **Email**: info@trinkoto.com
- **Website**: https://trinkoto.com

---

**Last Updated**: August 26, 2025  
**Version**: 1.0.0  
**Status**: Production Ready 🚀