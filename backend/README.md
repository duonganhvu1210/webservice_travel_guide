# Travel Guide Backend API

REST API backend for Travel Guide application built with Node.js, Express, PostgreSQL, and JWT authentication.

## Features

- User authentication (Register, Login, Logout)
- Role-based access control (User, Guide, Admin)
- Place management (CRUD operations)
- Image management for places
- Comments and ratings system
- JWT token-based authentication

## Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: PostgreSQL
- **ORM**: Sequelize
- **Authentication**: JWT (JSON Web Tokens)
- **Password Hashing**: bcryptjs
- **Validation**: validator.js

## Installation

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create .env file from .env.example:
```bash
cp .env.example .env
```

4. Update .env with your database credentials and JWT secret:
```env
DB_HOST=localhost
DB_PORT=5432
DB_NAME=travel_guide_db
DB_USER=postgres
DB_PASSWORD=your_password
JWT_SECRET=your_super_secret_jwt_key
PORT=5000
```

5. Create PostgreSQL database:
```sql
CREATE DATABASE travel_guide_db;
```

## Running the Server

### Development mode (with auto-reload):
```bash
npm run dev
```

### Production mode:
```bash
npm start
```

Server will run on `http://localhost:5000`

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/logout` - Logout user (authenticated)
- `GET /api/auth/profile` - Get user profile (authenticated)

### Places
- `GET /api/places` - Get all places (with search and pagination)
- `GET /api/places/:id` - Get place details
- `POST /api/places` - Create place (guide only)
- `PUT /api/places/:id` - Update place (guide only)
- `DELETE /api/places/:id` - Delete place (guide only)

### Comments
- `GET /api/comments/place/:placeId` - Get comments for a place
- `POST /api/comments/place/:placeId` - Add comment (authenticated)
- `PUT /api/comments/:commentId` - Update comment
- `DELETE /api/comments/:commentId` - Delete comment

## Database Schema

- **users** - User accounts with roles
- **places** - Tourist places/attractions
- **place_images** - Images for places
- **comments** - Comments and ratings

## Project Structure

```
backend/
├── src/
│   ├── config/          # Database configuration
│   ├── controllers/     # Route handlers
│   ├── middleware/      # Auth and error handling
│   ├── models/          # Sequelize models
│   ├── routes/          # API routes
│   ├── utils/           # Helper functions
│   ├── app.js           # Express app setup
│   └── server.js        # Server entry point
├── package.json
├── .env.example
└── .gitignore
```

## Authentication

The API uses JWT tokens for authentication. Include the token in the Authorization header:
```
Authorization: Bearer <token>
```

## Example Usage

### Register
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"username":"john","email":"john@example.com","password":"password123","role":"guide"}'
```

### Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"john@example.com","password":"password123"}'
```

### Create Place (Authenticated)
```bash
curl -X POST http://localhost:5000/api/places \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{"name":"Eiffel Tower","description":"Famous landmark","location":"Paris","category":"landmark"}'
```

## License

MIT
