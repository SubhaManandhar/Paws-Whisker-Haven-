# User Login System - Paws & Whisker Haven

## Overview
This document describes the user login system implemented for the Paws & Whisker Haven pet care platform.

## Features Implemented

### 1. User Authentication
- **User Login Page** (`/login`): Allows existing users to sign in with email and password
- **User Registration Page** (`/register`): Allows new users to create accounts
- **Admin Login Page** (`/admin/login`): Separate admin authentication system

### 2. Backend API
- **Authentication Routes**: `/api/auth/login` and `/api/auth/register`
- **JWT Token Authentication**: Secure token-based authentication
- **Password Hashing**: Bcrypt encryption for password security
- **User Model**: Complete user data model with validation

### 3. Frontend Components
- **AuthContext**: Manages authentication state for both admin and regular users
- **Protected Routes**: Route protection for authenticated users
- **Responsive Design**: Mobile-friendly login and registration forms

## File Structure

### Backend Files
```
backend/
├── models/
│   └── User.js                 # User database model
├── routes/
│   └── auth.js                 # Authentication API routes
├── config/
│   └── database.js             # Database configuration
└── server.js                   # Main server file
```

### Frontend Files
```
src/
├── pages/
│   ├── UserLogin.jsx           # User login page
│   ├── UserLogin.css           # Login page styles
│   ├── UserRegister.jsx        # User registration page
│   └── UserRegister.css        # Registration page styles
├── contexts/
│   └── AuthContext.jsx         # Authentication context
├── services/
│   └── api.js                  # API service functions
└── components/
    └── Navbar.jsx              # Updated navigation with login links
```

## Database Schema

### Users Table
```sql
CREATE TABLE users (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  phone VARCHAR(255) NOT NULL,
  password VARCHAR(255),
  address TEXT,
  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
  updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login

### Request/Response Format

#### Register User
```json
POST /api/auth/register
{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "1234567890",
  "password": "password123",
  "address": "123 Main St, City, State"
}

Response:
{
  "message": "User created successfully",
  "token": "jwt_token_here",
  "user": {
    "id": 1,
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "1234567890",
    "address": "123 Main St, City, State"
  }
}
```

#### Login User
```json
POST /api/auth/login
{
  "email": "john@example.com",
  "password": "password123"
}

Response:
{
  "message": "Login successful",
  "token": "jwt_token_here",
  "user": {
    "id": 1,
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "1234567890",
    "address": "123 Main St, City, State"
  }
}
```

## Security Features

1. **Password Hashing**: All passwords are hashed using bcrypt
2. **JWT Tokens**: Secure token-based authentication
3. **Input Validation**: Server-side validation for all inputs
4. **Error Handling**: Comprehensive error handling and user feedback
5. **CORS**: Cross-origin resource sharing configured

## Usage

### For Users
1. Navigate to `/register` to create a new account
2. Fill in all required fields (name, email, phone, password)
3. Optional: Add your address
4. Click "Create Account" to register
5. Use your email and password to login at `/login`

### For Developers
1. Start the backend server: `cd backend && npm start`
2. Start the frontend: `npm run dev`
3. Access the application at `http://localhost:5173`
4. Test the login system at `/login` and `/register`

## Environment Variables

Create a `.env` file in the backend directory:
```env
PORT=3000
DB_HOST=localhost
DB_USER=root
DB_PASS=your_password
DB_NAME=paws_whisker_haven
DB_DIALECT=mysql
JWT_SECRET=your-super-secret-jwt-key
NODE_ENV=development
```

## Dependencies

### Backend
- express
- bcryptjs
- jsonwebtoken
- sequelize
- mysql2
- cors
- dotenv

### Frontend
- react
- react-router-dom
- axios

## Notes

- The system supports both regular users and admin users
- Admin authentication is separate from regular user authentication
- All forms include proper validation and error handling
- The UI is fully responsive and mobile-friendly
- JWT tokens are stored in localStorage for session management 