# E-commerce Backend API

A comprehensive RESTful API for an e-commerce platform built with Node.js, Express, and MongoDB. Features include user authentication with JWT, complete item management, order processing, and daily sales reporting.

## Features

- ✅ **User Authentication**: Register, login with JWT token-based authentication
- ✅ **Item Management**: Full CRUD operations for products
- ✅ **Order System**: Create orders, track status, view order history
- ✅ **Reporting**: Daily sales reports and analytics
- ✅ **Role-Based Access**: Admin and user roles with different permissions
- ✅ **Database Seeding**: Pre-populated demo data for testing

## Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JWT (JSON Web Tokens)
- **Password Hashing**: bcryptjs
- **Validation**: express-validator

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (running locally or MongoDB Atlas)
- npm or yarn

## Installation

1. **Clone or navigate to the project directory**:
   ```bash
   cd /Users/acs/backend_for_lesson
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Environment Setup**:
   - Copy `.env.example` to `.env`
   - Update the environment variables:
     ```env
     PORT=5000
     MONGODB_URI=mongodb://localhost:27017/ecommerce
     JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
     JWT_EXPIRE=7d
     NODE_ENV=development
     ```

4. **Start MongoDB**:
   - Make sure MongoDB is running on your system
   - For local MongoDB: `mongod`
   - Or use MongoDB Atlas connection string

5. **Seed the Database** (Optional but recommended):
   ```bash
   npm run seed
   ```

6. **Start the Server**:
   ```bash
   # Development mode with auto-reload
   npm run dev

   # Production mode
   npm start
   ```

The server will start on `http://localhost:5000`

## API Endpoints

### Authentication (`/api/auth`)

| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| POST | `/api/auth/register` | Register new user | Public |
| POST | `/api/auth/login` | Login user | Public |
| GET | `/api/auth/profile` | Get user profile | Private |

### Items (`/api/items`)

| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| GET | `/api/items` | Get all items (with pagination) | Public |
| GET | `/api/items/:id` | Get single item | Public |
| POST | `/api/items` | Create new item | Admin |
| PUT | `/api/items/:id` | Update item | Admin |
| DELETE | `/api/items/:id` | Delete item | Admin |

### Orders (`/api/orders`)

| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| POST | `/api/orders` | Create new order | Private |
| GET | `/api/orders` | Get user's orders | Private |
| GET | `/api/orders/:id` | Get order details | Private |
| GET | `/api/orders/admin/all` | Get all orders | Admin |
| PUT | `/api/orders/:id/status` | Update order status | Admin |

### Reports (`/api/reports`)

| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| GET | `/api/reports/daily?date=YYYY-MM-DD` | Get daily report | Admin |
| GET | `/api/reports/range?startDate=YYYY-MM-DD&endDate=YYYY-MM-DD` | Get date range report | Admin |

## Database Seeder

The seeder creates demo data for testing:

- **2 Admin users**
- **5 Regular users**
- **20 Items** across categories (Electronics, Clothing, Books, Home & Garden, Sports)
- **15-20 Orders** with various statuses

### Login Credentials (After Seeding)

**Admin Account**:
- Email: `admin@example.com`
- Password: `admin123`

**User Account**:
- Email: `john@example.com`
- Password: `user123`

## Usage Examples

### 1. Register a New User

```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "password": "password123"
  }'
```

### 2. Login

```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@example.com",
    "password": "admin123"
  }'
```

Response includes JWT token:
```json
{
  "success": true,
  "data": {
    "_id": "...",
    "name": "Admin User",
    "email": "admin@example.com",
    "role": "admin",
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

### 3. Get All Items

```bash
curl http://localhost:5000/api/items
```

### 4. Create an Order (Requires Authentication)

```bash
curl -X POST http://localhost:5000/api/orders \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "items": [
      {
        "item": "ITEM_ID_HERE",
        "quantity": 2
      }
    ],
    "shippingAddress": {
      "street": "123 Main St",
      "city": "New York",
      "state": "NY",
      "zipCode": "10001"
    }
  }'
```

### 5. Get Daily Report (Admin Only)

```bash
curl http://localhost:5000/api/reports/daily?date=2025-12-01 \
  -H "Authorization: Bearer ADMIN_JWT_TOKEN"
```

## Project Structure

```
backend_for_lesson/
├── config/
│   └── database.js          # MongoDB connection
├── controllers/
│   ├── authController.js    # Authentication logic
│   ├── itemController.js    # Item CRUD operations
│   ├── orderController.js   # Order management
│   └── reportController.js  # Reporting logic
├── middleware/
│   ├── auth.js              # JWT authentication & authorization
│   └── validation.js        # Input validation
├── models/
│   ├── User.js              # User schema
│   ├── Item.js              # Item schema
│   └── Order.js             # Order schema
├── routes/
│   ├── authRoutes.js        # Auth endpoints
│   ├── itemRoutes.js        # Item endpoints
│   ├── orderRoutes.js       # Order endpoints
│   └── reportRoutes.js      # Report endpoints
├── seeders/
│   └── seed.js              # Database seeder
├── .env                     # Environment variables
├── .env.example             # Environment template
├── .gitignore              # Git ignore rules
├── package.json            # Dependencies
└── server.js               # Application entry point
```

## Testing with Postman or Thunder Client

1. Import the API endpoints into your REST client
2. Run the seeder: `npm run seed`
3. Login as admin or user to get JWT token
4. Add the token to Authorization header: `Bearer YOUR_TOKEN`
5. Test all endpoints

## Error Handling

The API returns consistent error responses:

```json
{
  "success": false,
  "message": "Error description",
  "errors": [] // Validation errors if applicable
}
```

## Security Features

- Password hashing with bcrypt
- JWT token-based authentication
- Role-based access control (RBAC)
- Input validation and sanitization
- Protected routes with middleware

## Development

```bash
# Install dependencies
npm install

# Run in development mode (with auto-reload)
npm run dev

# Seed database
npm run seed

# Run in production mode
npm start
```

## License

ISC

## Support

For issues or questions, please create an issue in the repository.
