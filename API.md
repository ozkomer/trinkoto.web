# 🌐 Trinkoto API Documentation

## 📋 General Information

**Base URL**: `http://localhost:3000/api` (Development)  
**Base URL**: `https://your-domain.com/api` (Production)  
**Content-Type**: `application/json`  
**Authentication**: Cookie-based (for Admin endpoints)

## 🔐 Authentication

### Admin Endpoints
Admin endpoints require authentication. Protected by middleware.

```typescript
// Middleware authentication
export function middleware(request: NextRequest) {
  const token = request.cookies.get('auth-token')?.value;
  
  if (!token) {
    return NextResponse.redirect(new URL('/login', request.url));
  }
  
  // Token validation logic
}
```

## 🚗 Cars API

### GET /api/cars
Retrieves the car list.

**Query Parameters:**
- `page` (optional): Page number (default: 1)
- `limit` (optional): Cars per page (default: 10)
- `search` (optional): Search term
- `minPrice` (optional): Minimum price
- `maxPrice` (optional): Maximum price
- `carType` (optional): Car type
- `fuelType` (optional): Fuel type

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "name": "Toyota Corolla",
      "price": 250.00,
      "duration": "Daily",
      "carType": "Sedan",
      "amenities": "AC, GPS, Bluetooth",
      "rating": "4.5",
      "fuelType": "Gasoline",
      "location": "Istanbul",
      "image": "/images/corolla.jpg",
      "description": "Comfortable and economical sedan",
      "year": 2020,
      "mileage": 50000,
      "transmission": "Automatic",
      "seats": 5,
      "doors": 4,
      "isAvailable": true,
      "createdAt": "2025-08-26T15:28:40.503Z",
      "updatedAt": "2025-08-26T15:28:40.503Z"
    }
  ],
  "count": 1,
  "totalPages": 1,
  "currentPage": 1
}
```

### POST /api/cars
Adds a new car.

**Request Body:**
```json
{
  "name": "Toyota Corolla",
  "price": 250.00,
  "duration": "Daily",
  "carType": "Sedan",
  "amenities": "AC, GPS, Bluetooth",
  "rating": "4.5",
  "fuelType": "Gasoline",
  "location": "Istanbul",
  "image": "/images/corolla.jpg",
  "description": "Comfortable and economical sedan",
  "year": 2020,
  "mileage": 50000,
  "transmission": "Automatic",
  "seats": 5,
  "doors": 4
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "name": "Toyota Corolla",
    "price": 250.00,
    "createdAt": "2025-08-26T15:28:40.503Z"
  }
}
```

### GET /api/cars/[id]
Retrieves details of a specific car.

**Response:**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "name": "Toyota Corolla",
    "price": 250.00,
    "duration": "Daily",
    "carType": "Sedan",
    "amenities": "AC, GPS, Bluetooth",
    "rating": "4.5",
    "fuelType": "Gasoline",
    "location": "Istanbul",
    "image": "/images/corolla.jpg",
    "description": "Comfortable and economical sedan",
    "year": 2020,
    "mileage": 50000,
    "transmission": "Automatic",
    "seats": 5,
    "doors": 4,
    "isAvailable": true,
    "createdAt": "2025-08-26T15:28:40.503Z",
    "updatedAt": "2025-08-26T15:28:40.503Z"
  }
}
```

### PUT /api/cars/[id]
Updates car information.

**Request Body:** (Partial update supported)
```json
{
  "price": 275.00,
  "isAvailable": false
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "price": 275.00,
    "isAvailable": false,
    "updatedAt": "2025-08-26T15:28:40.503Z"
  }
}
```

### DELETE /api/cars/[id]
Deletes a car.

**Response:**
```json
{
  "success": true,
  "message": "Car deleted successfully"
}
```

## 👥 Users API

### GET /api/users
Retrieves the user list (Admin only).

**Query Parameters:**
- `page` (optional): Page number (default: 1)
- `limit` (optional): Users per page (default: 10)
- `search` (optional): Search term
- `isAdmin` (optional): Filter admin users

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "email": "admin@trinkoto.com",
      "firstName": "Admin",
      "lastName": "User",
      "phone": "+905551234567",
      "address": "Istanbul, Turkey",
      "isAdmin": true,
      "createdAt": "2025-08-26T15:28:40.503Z"
    }
  ],
  "count": 1,
  "totalPages": 1,
  "currentPage": 1
}
```

### POST /api/users
Adds a new user.

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "securepassword123",
  "firstName": "John",
  "lastName": "Doe",
  "phone": "+905551234567",
  "address": "Istanbul, Turkey",
  "isAdmin": false
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": 2,
    "email": "user@example.com",
    "firstName": "John",
    "lastName": "Doe",
    "isAdmin": false,
    "createdAt": "2025-08-26T15:28:40.503Z"
  }
}
```

### GET /api/users/[id]
Retrieves details of a specific user.

**Response:**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "email": "admin@trinkoto.com",
    "firstName": "Admin",
    "lastName": "User",
    "phone": "+905551234567",
    "address": "Istanbul, Turkey",
    "isAdmin": true,
    "createdAt": "2025-08-26T15:28:40.503Z"
  }
}
```

## 📅 Bookings API

### GET /api/bookings
Retrieves the booking list (Admin only).

**Query Parameters:**
- `page` (optional): Page number (default: 1)
- `limit` (optional): Bookings per page (default: 10)
- `status` (optional): Booking status
- `userId` (optional): User ID
- `carId` (optional): Car ID

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "userId": 1,
      "carId": 1,
      "startDate": "2025-09-01T10:00:00.000Z",
      "endDate": "2025-09-03T10:00:00.000Z",
      "totalPrice": 500.00,
      "status": "CONFIRMED",
      "createdAt": "2025-08-26T15:28:40.503Z",
      "user": {
        "firstName": "John",
        "lastName": "Doe",
        "email": "john@example.com"
      },
      "car": {
        "name": "Toyota Corolla",
        "image": "/images/corolla.jpg",
        "price": 250.00
      }
    }
  ],
  "count": 1,
  "totalPages": 1,
  "currentPage": 1
}
```

### POST /api/bookings
Creates a new booking.

**Request Body:**
```json
{
  "userId": 1,
  "carId": 1,
  "startDate": "2025-09-01T10:00:00.000Z",
  "endDate": "2025-09-03T10:00:00.000Z",
  "totalPrice": 500.00
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "userId": 1,
    "carId": 1,
    "startDate": "2025-09-01T10:00:00.000Z",
    "endDate": "2025-09-03T10:00:00.000Z",
    "totalPrice": 500.00,
    "status": "PENDING",
    "createdAt": "2025-08-26T15:28:40.503Z"
  }
}
```

## 💰 Price Calculations API

### GET /api/price-calculations
Retrieves the price calculation list (Admin only).

**Query Parameters:**
- `page` (optional): Page number (default: 1)
- `limit` (optional): Records per page (default: 10)
- `brand` (optional): Brand filter
- `model` (optional): Model filter

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "first_name": "Test",
      "last_name": "User",
      "phone": "5551234567",
      "email": "test@example.com",
      "year": 2020,
      "brand": "Toyota",
      "model": "Corolla",
      "body_type": "Sedan",
      "fuel_type": "Gasoline",
      "transmission": "Automatic",
      "type": "Passenger",
      "equipment": "Premium",
      "version": "1.6",
      "km": 50000,
      "vehicle_type": "Used",
      "avg_price": 250000,
      "suggested_price": 240000,
      "instant_sale_price": 230000,
      "avg_km": 45000,
      "suggested_price_min": 235000,
      "suggested_price_max": 245000,
      "api_response": {
        "test": "data"
      },
      "created_at": "2025-08-26T15:28:40.503Z",
      "updated_at": "2025-08-26T15:28:40.503Z"
    }
  ],
  "count": 1,
  "totalPages": 1,
  "currentPage": 1
}
```

### POST /api/price-calculations
Creates a new price calculation.

**Request Body:**
```json
{
  "firstName": "Test",
  "lastName": "User",
  "phone": "5551234567",
  "email": "test@example.com",
  "year": 2020,
  "brand": "Toyota",
  "model": "Corolla",
  "bodyType": "Sedan",
  "fuelType": "Gasoline",
  "transmission": "Automatic",
  "type": "Passenger",
  "equipment": "Premium",
  "version": "1.6",
  "km": 50000,
  "vehicleType": "Used"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "first_name": "Test",
    "last_name": "User",
    "phone": "5551234567",
    "email": "test@example.com",
    "year": 2020,
    "brand": "Toyota",
    "model": "Corolla",
    "body_type": "Sedan",
    "fuel_type": "Gasoline",
    "transmission": "Automatic",
    "type": "Passenger",
    "equipment": "Premium",
    "version": "1.6",
    "km": 50000,
    "vehicle_type": "Used",
    "avg_price": 250000,
    "suggested_price": 240000,
    "instant_sale_price": 230000,
    "avg_km": 45000,
    "suggested_price_min": 235000,
    "suggested_price_max": 245000,
    "api_response": {
      "test": "data"
    },
    "created_at": "2025-08-26T15:28:40.503Z",
    "updated_at": "2025-08-26T15:28:40.503Z"
  }
}
```

## 🔍 Search API

### GET /api/search
Searches for cars.

**Query Parameters:**
- `q` (required): Search term
- `page` (optional): Page number (default: 1)
- `limit` (optional): Results per page (default: 10)

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "name": "Toyota Corolla",
      "price": 250.00,
      "carType": "Sedan",
      "location": "Istanbul",
      "image": "/images/corolla.jpg"
    }
  ],
  "count": 1,
  "totalPages": 1,
  "currentPage": 1
}
```

## 📊 Reference Data APIs

### GET /api/brands
Retrieves the brand list.

**Response:**
```json
{
  "success": true,
  "data": [
    "Toyota",
    "Honda",
    "Ford",
    "BMW",
    "Mercedes"
  ]
}
```

### GET /api/models
Retrieves the model list.

**Query Parameters:**
- `brand` (optional): Brand filter

**Response:**
```json
{
  "success": true,
  "data": [
    "Corolla",
    "Camry",
    "RAV4",
    "Highlander"
  ]
}
```

### GET /api/body-types
Retrieves the body type list.

**Response:**
```json
{
  "success": true,
  "data": [
    "Sedan",
    "SUV",
    "Hatchback",
    "Coupe",
    "Wagon"
  ]
}
```

### GET /api/fuel-types
Retrieves the fuel type list.

**Response:**
```json
{
  "success": true,
  "data": [
    "Gasoline",
    "Diesel",
    "Hybrid",
    "Electric",
    "LPG"
  ]
}
```

### GET /api/transmissions
Retrieves the transmission type list.

**Response:**
```json
{
  "success": true,
  "data": [
    "Manual",
    "Automatic",
    "Semi-Automatic",
    "CVT"
  ]
}
```

### GET /api/years
Retrieves the year list.

**Response:**
```json
{
  "success": true,
  "data": [
    2025,
    2024,
    2023,
    2022,
    2021,
    2020
  ]
}
```

## ⚠️ Error Handling

### Error Response Format
```json
{
  "success": false,
  "error": "Error message",
  "code": "ERROR_CODE",
  "details": {
    "field": "Error details"
  }
}
```

### Common Error Codes
- `VALIDATION_ERROR`: Form validation error
- `NOT_FOUND`: Record not found
- `UNAUTHORIZED`: Unauthorized access
- `FORBIDDEN`: Access denied
- `INTERNAL_ERROR`: Server error

### HTTP Status Codes
- `200`: Success
- `201`: Created
- `400`: Bad Request
- `401`: Unauthorized
- `403`: Forbidden
- `404`: Not Found
- `500`: Internal Server Error

## 📝 Rate Limiting

Rate limiting is planned for API endpoints:

- **Public endpoints**: 100 requests/minute
- **Authenticated endpoints**: 1000 requests/minute
- **Admin endpoints**: 5000 requests/minute

## 🔒 Security

### CORS Policy
```typescript
// CORS configuration
const corsOptions = {
  origin: process.env.NEXT_PUBLIC_APP_URL,
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization']
};
```

### Input Validation
- All inputs are validated with Prisma schema
- SQL injection protection (Prisma ORM)
- XSS protection (Next.js built-in)

### Authentication
- Cookie-based session management
- JWT token validation (future implementation)
- Role-based access control

## 📚 SDK and Client Libraries

### JavaScript/TypeScript
```typescript
// Trinkoto API Client
class TrinkotoAPI {
  private baseURL: string;
  
  constructor(baseURL: string) {
    this.baseURL = baseURL;
  }
  
  async getCars(params?: CarSearchParams): Promise<CarResponse> {
    const response = await fetch(`${this.baseURL}/cars?${new URLSearchParams(params)}`);
    return response.json();
  }
  
  async createBooking(booking: CreateBookingRequest): Promise<BookingResponse> {
    const response = await fetch(`${this.baseURL}/bookings`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(booking)
    });
    return response.json();
  }
}

// Usage
const api = new TrinkotoAPI('https://api.trinkoto.com');
const cars = await api.getCars({ limit: 10 });
```

### cURL Examples
```bash
# Car list
curl -X GET "https://api.trinkoto.com/api/cars?limit=5"

# New booking
curl -X POST "https://api.trinkoto.com/api/bookings" \
  -H "Content-Type: application/json" \
  -d '{
    "userId": 1,
    "carId": 1,
    "startDate": "2025-09-01T10:00:00.000Z",
    "endDate": "2025-09-03T10:00:00.000Z",
    "totalPrice": 500.00
  }'

# Admin endpoint (with cookie)
curl -X GET "https://api.trinkoto.com/api/users" \
  -H "Cookie: auth-token=your-token-here"
```

## 🚀 Webhook Support

Webhook support will be added in future versions:

- **Booking Created**: When a new booking is created
- **Booking Updated**: When a booking is updated
- **Car Status Changed**: When car status changes

## 📈 API Versioning

API versioning will be added in future implementation:

- **Current**: v1 (default)
- **Future**: v2, v3 (with backward compatibility)

---

**Last Updated**: August 26, 2025  
**API Version**: v1  
**Status**: Production Ready 🚀
