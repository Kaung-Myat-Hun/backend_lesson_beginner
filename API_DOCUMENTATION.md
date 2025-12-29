# API Documentation

Complete API reference for the E-commerce Backend API.

## Base URL

```
http://localhost:5000/api
```

## Authentication

Most endpoints require authentication using JWT tokens. Include the token in the Authorization header:

```
Authorization: Bearer YOUR_JWT_TOKEN
```

## Response Format

All responses follow this structure:

**Success Response:**
```json
{
  "success": true,
  "data": { ... }
}
```

**Error Response:**
```json
{
  "success": false,
  "message": "Error description",
  "errors": [] // Optional validation errors
}
```

---

## Authentication Endpoints

### Register User

Create a new user account.

**Endpoint:** `POST /api/auth/register`

**Access:** Public

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "role": "user" // Optional: "user" or "admin", defaults to "user"
}
```

**Response:** `201 Created`
```json
{
  "success": true,
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "user",
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

**Validation Rules:**
- `name`: Required, non-empty string
- `email`: Required, valid email format
- `password`: Required, minimum 6 characters

---

### Login

Authenticate user and receive JWT token.

**Endpoint:** `POST /api/auth/login`

**Access:** Public

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:** `200 OK`
```json
{
  "success": true,
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "user",
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

**Error Response:** `401 Unauthorized`
```json
{
  "success": false,
  "message": "Invalid email or password"
}
```

---

### Get User Profile

Get authenticated user's profile information.

**Endpoint:** `GET /api/auth/profile`

**Access:** Private (requires authentication)

**Headers:**
```
Authorization: Bearer YOUR_JWT_TOKEN
```

**Response:** `200 OK`
```json
{
  "success": true,
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "user",
    "createdAt": "2025-12-01T10:30:00.000Z"
  }
}
```

---

## Item Endpoints

### Get All Items

Retrieve all items with pagination and optional filtering.

**Endpoint:** `GET /api/items`

**Access:** Public

**Query Parameters:**
- `page` (optional): Page number, default: 1
- `limit` (optional): Items per page, default: 10
- `category` (optional): Filter by category

**Example:**
```
GET /api/items?page=1&limit=10&category=Electronics
```

**Response:** `200 OK`
```json
{
  "success": true,
  "data": [
    {
      "_id": "507f1f77bcf86cd799439011",
      "name": "Laptop Pro 15",
      "description": "High-performance laptop",
      "price": 1299.99,
      "category": "Electronics",
      "stock": 25,
      "imageUrl": "https://example.com/laptop.jpg",
      "createdAt": "2025-12-01T10:00:00.000Z",
      "updatedAt": "2025-12-01T10:00:00.000Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 20,
    "pages": 2
  }
}
```

---

### Get Single Item

Retrieve details of a specific item.

**Endpoint:** `GET /api/items/:id`

**Access:** Public

**Response:** `200 OK`
```json
{
  "success": true,
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "name": "Laptop Pro 15",
    "description": "High-performance laptop",
    "price": 1299.99,
    "category": "Electronics",
    "stock": 25,
    "imageUrl": "https://example.com/laptop.jpg",
    "createdAt": "2025-12-01T10:00:00.000Z",
    "updatedAt": "2025-12-01T10:00:00.000Z"
  }
}
```

**Error Response:** `404 Not Found`
```json
{
  "success": false,
  "message": "Item not found"
}
```

---

### Create Item

Create a new item (Admin only).

**Endpoint:** `POST /api/items`

**Access:** Private/Admin

**Headers:**
```
Authorization: Bearer ADMIN_JWT_TOKEN
```

**Request Body:**
```json
{
  "name": "New Product",
  "description": "Product description",
  "price": 99.99,
  "category": "Electronics",
  "stock": 50,
  "imageUrl": "https://example.com/product.jpg"
}
```

**Response:** `201 Created`
```json
{
  "success": true,
  "data": {
    "_id": "507f1f77bcf86cd799439012",
    "name": "New Product",
    "description": "Product description",
    "price": 99.99,
    "category": "Electronics",
    "stock": 50,
    "imageUrl": "https://example.com/product.jpg",
    "createdAt": "2025-12-01T11:00:00.000Z",
    "updatedAt": "2025-12-01T11:00:00.000Z"
  }
}
```

**Validation Rules:**
- `name`: Required, non-empty string
- `price`: Required, positive number
- `stock`: Optional, non-negative integer
- `category`: Optional string
- `description`: Optional string
- `imageUrl`: Optional string

---

### Update Item

Update an existing item (Admin only).

**Endpoint:** `PUT /api/items/:id`

**Access:** Private/Admin

**Headers:**
```
Authorization: Bearer ADMIN_JWT_TOKEN
```

**Request Body:** (same as Create Item)

**Response:** `200 OK`

---

### Delete Item

Delete an item (Admin only).

**Endpoint:** `DELETE /api/items/:id`

**Access:** Private/Admin

**Headers:**
```
Authorization: Bearer ADMIN_JWT_TOKEN
```

**Response:** `200 OK`
```json
{
  "success": true,
  "message": "Item deleted successfully"
}
```

---

## Order Endpoints

### Create Order

Create a new order for the authenticated user.

**Endpoint:** `POST /api/orders`

**Access:** Private

**Headers:**
```
Authorization: Bearer YOUR_JWT_TOKEN
```

**Request Body:**
```json
{
  "items": [
    {
      "item": "507f1f77bcf86cd799439011",
      "quantity": 2
    },
    {
      "item": "507f1f77bcf86cd799439012",
      "quantity": 1
    }
  ],
  "shippingAddress": {
    "street": "123 Main St",
    "city": "New York",
    "state": "NY",
    "zipCode": "10001"
  }
}
```

**Response:** `201 Created`
```json
{
  "success": true,
  "data": {
    "_id": "507f1f77bcf86cd799439013",
    "user": {
      "_id": "507f1f77bcf86cd799439010",
      "name": "John Doe",
      "email": "john@example.com"
    },
    "items": [
      {
        "item": {
          "_id": "507f1f77bcf86cd799439011",
          "name": "Laptop Pro 15",
          "price": 1299.99
        },
        "quantity": 2,
        "price": 1299.99
      }
    ],
    "totalAmount": 2599.98,
    "status": "pending",
    "shippingAddress": {
      "street": "123 Main St",
      "city": "New York",
      "state": "NY",
      "zipCode": "10001"
    },
    "createdAt": "2025-12-01T12:00:00.000Z",
    "updatedAt": "2025-12-01T12:00:00.000Z"
  }
}
```

**Validation:**
- Validates item existence
- Checks stock availability
- Automatically calculates total amount
- Updates item stock after order creation

**Error Responses:**
- `404`: Item not found
- `400`: Insufficient stock

---

### Get User Orders

Get all orders for the authenticated user.

**Endpoint:** `GET /api/orders`

**Access:** Private

**Headers:**
```
Authorization: Bearer YOUR_JWT_TOKEN
```

**Response:** `200 OK`
```json
{
  "success": true,
  "data": [
    {
      "_id": "507f1f77bcf86cd799439013",
      "items": [...],
      "totalAmount": 2599.98,
      "status": "pending",
      "shippingAddress": {...},
      "createdAt": "2025-12-01T12:00:00.000Z",
      "updatedAt": "2025-12-01T12:00:00.000Z"
    }
  ]
}
```

---

### Get Order by ID

Get details of a specific order.

**Endpoint:** `GET /api/orders/:id`

**Access:** Private (own orders) or Admin (all orders)

**Headers:**
```
Authorization: Bearer YOUR_JWT_TOKEN
```

**Response:** `200 OK`

**Authorization:**
- Users can only view their own orders
- Admins can view any order

---

### Get All Orders (Admin)

Get all orders in the system with pagination.

**Endpoint:** `GET /api/orders/admin/all`

**Access:** Private/Admin

**Headers:**
```
Authorization: Bearer ADMIN_JWT_TOKEN
```

**Query Parameters:**
- `page` (optional): Page number, default: 1
- `limit` (optional): Orders per page, default: 10

**Response:** `200 OK`
```json
{
  "success": true,
  "data": [...],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 50,
    "pages": 5
  }
}
```

---

### Update Order Status

Update the status of an order (Admin only).

**Endpoint:** `PUT /api/orders/:id/status`

**Access:** Private/Admin

**Headers:**
```
Authorization: Bearer ADMIN_JWT_TOKEN
```

**Request Body:**
```json
{
  "status": "shipped"
}
```

**Valid Status Values:**
- `pending`
- `processing`
- `shipped`
- `delivered`
- `cancelled`

**Response:** `200 OK`

---

## Report Endpoints

### Get Daily Report

Get sales and order statistics for a specific date.

**Endpoint:** `GET /api/reports/daily?date=YYYY-MM-DD`

**Access:** Private/Admin

**Headers:**
```
Authorization: Bearer ADMIN_JWT_TOKEN
```

**Query Parameters:**
- `date` (required): Date in YYYY-MM-DD format

**Example:**
```
GET /api/reports/daily?date=2025-12-01
```

**Response:** `200 OK`
```json
{
  "success": true,
  "data": {
    "date": "2025-12-01",
    "summary": {
      "totalOrders": 15,
      "totalRevenue": "5432.50",
      "averageOrderValue": "362.17"
    },
    "ordersByStatus": {
      "pending": 3,
      "processing": 5,
      "shipped": 4,
      "delivered": 2,
      "cancelled": 1
    },
    "salesByCategory": {
      "Electronics": {
        "count": 25,
        "revenue": 3500.00
      },
      "Clothing": {
        "count": 15,
        "revenue": 1200.50
      }
    },
    "orders": [
      {
        "_id": "507f1f77bcf86cd799439013",
        "totalAmount": 299.99,
        "status": "delivered",
        "itemCount": 2,
        "createdAt": "2025-12-01T10:30:00.000Z"
      }
    ]
  }
}
```

---

### Get Date Range Report

Get sales statistics for a date range.

**Endpoint:** `GET /api/reports/range?startDate=YYYY-MM-DD&endDate=YYYY-MM-DD`

**Access:** Private/Admin

**Headers:**
```
Authorization: Bearer ADMIN_JWT_TOKEN
```

**Query Parameters:**
- `startDate` (required): Start date in YYYY-MM-DD format
- `endDate` (required): End date in YYYY-MM-DD format

**Example:**
```
GET /api/reports/range?startDate=2025-12-01&endDate=2025-12-07
```

**Response:** `200 OK`
```json
{
  "success": true,
  "data": {
    "startDate": "2025-12-01",
    "endDate": "2025-12-07",
    "summary": {
      "totalOrders": 87,
      "totalRevenue": "15432.50",
      "averageOrderValue": "177.38"
    },
    "ordersByStatus": {
      "pending": 10,
      "processing": 25,
      "shipped": 30,
      "delivered": 20,
      "cancelled": 2
    }
  }
}
```

---

## Status Codes

| Code | Description |
|------|-------------|
| 200 | OK - Request successful |
| 201 | Created - Resource created successfully |
| 400 | Bad Request - Invalid input |
| 401 | Unauthorized - Authentication required or failed |
| 403 | Forbidden - Insufficient permissions |
| 404 | Not Found - Resource not found |
| 500 | Internal Server Error - Server error |

---

## Rate Limiting

Currently, there is no rate limiting implemented. Consider adding rate limiting for production use.

---

## Notes

- All dates are in ISO 8601 format
- All prices are in decimal format (e.g., 99.99)
- Pagination starts at page 1
- JWT tokens expire based on `JWT_EXPIRE` environment variable (default: 7 days)
