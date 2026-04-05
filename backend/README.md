# Financial Dashboard API

A comprehensive financial dashboard API built with Express, TypeScript, Prisma, and PostgreSQL. Features user authentication, role-based access control, financial record management, and analytics endpoints.

## Features

- **Authentication**: JWT-based user authentication with registration and login
- **RBAC**: Role-based access control (Admin, Analyst, User roles)
- **Record Management**: Create, read, update, and delete financial records with soft delete support
- **Analytics**: Dashboard with summary statistics and trend analysis
- **Validation**: Request validation with Zod schemas
- **Error Handling**: Comprehensive error handling with custom error classes
- **Database**: Prisma ORM with PostgreSQL database

## Project Structure

```
finance-dashboard-api/
├── prisma/                 # Database schema and migrations
├── src/
│   ├── routes/            # API route definitions
│   ├── controllers/        # Route controllers
│   ├── services/          # Business logic
│   ├── middleware/        # Express middleware
│   ├── schemas/           # Validation schemas (Zod)
│   ├── utils/             # Utility functions
│   ├── types/             # TypeScript type definitions
│   ├── __tests__/         # Test files
│   ├── app.ts             # Express app setup
│   └── server.ts          # Server entry point
├── package.json
├── tsconfig.json
├── .env                   # Environment variables (gitignored)
└── README.md
```

## Getting Started

### Prerequisites

- Node.js 16+
- PostgreSQL 12+
- npm or yarn

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables:
   ```bash
   cp .env.example .env
   ```

4. Run Prisma migrations:
   ```bash
   npm run prisma:migrate
   ```

5. Seed the database (optional):
   ```bash
   npm run seed
   ```

### Development

Start the development server:
```bash
npm run dev
```

The API will be available at `http://localhost:3000`

### Building

Build the project for production:
```bash
npm run build
```

### Testing

Run tests:
```bash
npm test
```

Run tests in watch mode:
```bash
npm run test:watch
```

## API Endpoints

### Authentication
- `POST /auth/register` - Register a new user
- `POST /auth/login` - User login

### Users
- `GET /users` - List users
- `PATCH /users/:id` - Update user (status toggle)

### Records
- `GET /records` - List records with filters
- `POST /records` - Create a new record
- `GET /records/:id` - Get a specific record
- `PATCH /records/:id` - Update a record
- `DELETE /records/:id` - Delete a record (soft delete)

### Dashboard
- `GET /dashboard/summary` - Dashboard summary
- `GET /dashboard/trends` - Financial trends

## Database Models

- **User**: Authentication and profile management with roles
- **Record**: Financial records with soft delete support
- **Category**: Financial record categories

## Environment Variables

- `DATABASE_URL`: PostgreSQL connection string
- `JWT_SECRET`: Secret key for JWT signing
- `PORT`: Server port (default: 3000)
- `NODE_ENV`: Environment (development/production)

## License

MIT
