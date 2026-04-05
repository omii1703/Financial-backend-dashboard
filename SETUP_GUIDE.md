# Financial Dashboard - Setup & Connection Guide

## Overview

This guide will help you set up both the frontend and backend applications and connect them together.

## Project Structure

```
financial backend dashboard/
├── backend/          # Express.js API server
└── frontend/         # Next.js frontend application
```

## Prerequisites

- Node.js 18+ and npm
- Git

## Backend Setup

### 1. Install Dependencies

```bash
cd backend
npm install
```

### 2. Environment Configuration

Create a `.env` file in the backend directory:

```bash
cp .env.example .env
```

Configure your `.env` file with:
```
DATABASE_URL=your_database_url
JWT_SECRET=your_jwt_secret_key
JWT_EXPIRE=7d
PORT=5000
NODE_ENV=development
```

### 3. Database Setup

Run Prisma migrations:
```bash
npm run prisma:migrate
npm run prisma:generate
```

(Optional) Seed the database with sample data:
```bash
npm run seed
```

### 4. Start Backend

```bash
npm run dev
```

The backend API will be available at `http://localhost:5000`

### Backend API Endpoints

- **Auth**: `/auth/register`, `/auth/login`
- **Records**: `/records`, `/records/:id`
- **Dashboard**: `/dashboard/summary`, `/dashboard/trends`, `/dashboard/category-breakdown`
- **Users**: `/users`, `/users/:id`, `/users/:id/role`

## Frontend Setup

### 1. Install Dependencies

```bash
cd frontend
npm install
```

### 2. Environment Configuration

The frontend needs to connect to the backend API. Create/Update `.env.local`:

```bash
NEXT_PUBLIC_API_URL=http://localhost:5000
```

You can also update `.env.local.example` with the same content.

### 3. Start Frontend

```bash
npm run dev
```

The frontend will be available at `http://localhost:3000`

## Connecting Frontend and Backend

### 1. Verify Backend is Running

Before starting the frontend, ensure the backend is running:

```bash
# In backend directory
npm run dev
# You should see: Server running on port 5000
```

### 2. Verify Frontend Configuration

Check that `frontend/.env.local` has the correct API URL:

```
NEXT_PUBLIC_API_URL=http://localhost:5000
```

### 3. Test the Connection

1. Open http://localhost:3000 in your browser
2. You should be redirected to the login page
3. Try registering a new account
4. If registration succeeds, you're connected!

## Testing Features

### 1. Authentication

- Register a new user at `/register`
- Login with your credentials at `/login`
- Verify token is stored in browser localStorage

### 2. Dashboard

- After login, visit `/dashboard`
- You should see summary cards and charts
- If no data appears, the backend may not have records yet

### 3. Create a Record

- Navigate to `/records` > "+ New Record"
- Create an income or expense record
- Verify it appears in the records list

### 4. User Management (Admin Only)

- Login as an admin user (role: ADMIN)
- Navigate to `/users`
- View and manage user roles

## Troubleshooting

### Connection Issues

**Error: Cannot connect to API**
- Verify backend is running on port 5000
- Check firewall settings
- Ensure `NEXT_PUBLIC_API_URL` is set correctly

**CORS Errors**
- Backend needs to allow requests from `http://localhost:3000`
- Check backend's CORS configuration

### Authentication Issues

**Login fails but no error message**
- Check browser console for error details
- Verify user credentials in database
- Check backend logs

**"401 Unauthorized" after login**
- Token may be corrupted - clear localStorage in browser DevTools
- Verify JWT_SECRET in backend .env matches

### Database Issues

**Prisma migration fails**
- Ensure DATABASE_URL is correct in .env
- Run `npm run prisma:generate` to regenerate Prisma client
- Check database is accessible

## API Request Flow

The frontend submits requests to the backend like this:

```
Frontend (Next.js)
    ↓
Axios Instance (with token interceptor)
    ↓
Backend API (Express.js)
    ↓
Database (Prisma)
    ↓
Response back to Frontend
```

## Common Development Workflows

### Adding a New Feature

1. **Backend**: Add endpoint and database model
2. **Frontend**: 
   - Add types in `src/types/`
   - Create API client in `src/lib/`
   - Create hook in `src/hooks/`
   - Create components
   - Create page/route

### Debugging API Calls

Use browser DevTools Network tab:
1. Open DevTools (F12)
2. Go to Network tab
3. Perform action (login, create record, etc.)
4. Click on request to see details
5. Check Response tab for error messages

### Database Inspection

```bash
# In backend directory
npx prisma studio
```

This opens Prisma Studio at `http://localhost:5555` where you can view/edit database records.

## Production Deployment

### Backend

1. Set environment variables in production environment
2. Build: `npm run build`
3. Start: `npm start`
4. Use a service like PM2 for process management

### Frontend

1. Update `NEXT_PUBLIC_API_URL` to production backend URL
2. Build: `npm run build`
3. Start: `npm start`
4. Deploy to Vercel, Netlify, or your hosting platform

## Performance Tips

1. **Caching**: React Query automatically caches API responses
2. **Code Splitting**: Next.js automatically splits code by route
3. **Images**: Optimize images before uploading
4. **Database Indexes**: Add indexes on frequently queried fields

## Security Considerations

1. **Environment Variables**: Never commit .env files with secrets
2. **HTTPS**: Always use HTTPS in production
3. **CORS**: Configure CORS to only allow frontend URL in production
4. **JWT Expiration**: Set appropriate JWT expiration times
5. **Password Security**: Use strong password requirements

## Getting Help

- Check error messages in browser console and backend logs
- Review API response in Network tab
- Check database with Prisma Studio
- Review backend error logs for detailed error information

## Quick Command Reference

**Backend**
```bash
npm run dev              # Start development server
npm run build            # Build for production
npm test                 # Run tests
npm run prisma:migrate   # Run database migrations
npm run seed             # Seed database with sample data
```

**Frontend**
```bash
npm run dev              # Start development server
npm run build            # Build for production
npm run lint             # Run ESLint
npm run typecheck        # Check TypeScript types
```

## Next Steps

1. Verify both applications are running correctly
2. Test all authentication flows
3. Create test financial records
4. Explore all dashboard features
5. Test user management features (admin only)
6. Review code and customize as needed

Happy coding! 🚀
