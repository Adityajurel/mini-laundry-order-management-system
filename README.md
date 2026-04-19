# Mini Laundry Order Management System

A lightweight backend API system for managing daily dry cleaning / laundry orders.

## Features Implemented
- Create new laundry order
- Auto bill calculation
- Unique order ID generation
- Update order status
- View all orders
- Dashboard API
- Status-wise order count

## Tech Stack
- Node.js
- Express.js
- UUID
- In-memory storage
- Postman

## Setup Instructions
1. Open terminal
2. Run:
   npm install
3. Start server:
   npm run dev
4. Open:
   http://localhost:5000

## API Endpoints

### Create Order
POST /api/orders

### Get Orders
GET /api/orders

### Update Status
PUT /api/orders/:id/status

### Dashboard
GET /api/orders/dashboard

## AI Usage Report
Used ChatGPT heavily for:
- backend structure
- API route generation
- debugging
- README creation
- project planning

## Issues Fixed
- package.json script issue
- route export issue
- API testing and debugging

## Future Improvements
- MongoDB database
- React frontend
- login/authentication
- deployment