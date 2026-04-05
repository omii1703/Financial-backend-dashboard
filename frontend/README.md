# Finance Dashboard UI

A modern, full-featured financial dashboard frontend built with Next.js, TypeScript, and styled-components.

## Features

- **Authentication**: Secure login and registration with JWT tokens
- **Dashboard**: Overview of income, expenses, and net balance with visual charts
- **Records Management**: Create, read, update, and delete financial records
- **Advanced Filters**: Filter records by date range, type, and category
- **User Management**: Admin panel to manage users and their roles
- **Role-Based Access**: Different views and permissions based on user roles (Admin, Analyst, User)
- **Responsive Design**: Mobile-friendly interface with styled-components
- **Real-time Updates**: React Query for efficient data fetching and caching

## Tech Stack

- **Framework**: Next.js 14
- **Language**: TypeScript
- **Styling**: styled-components
- **State Management**: Zustand
- **Data Fetching**: React Query (@tanstack/react-query)
- **Charts**: Recharts
- **HTTP Client**: Axios
- **Icons**: React Icons

## Prerequisites

- Node.js 18+ 
- npm or yarn
- Backend API running on `http://localhost:5000`

## Installation

1. **Clone the repository**
```bash
cd frontend
```

2. **Install dependencies**
```bash
npm install
```

3. **Configure environment variables**
```bash
cp .env.local.example .env.local
```

Update `.env.local` with your backend API URL:
```
NEXT_PUBLIC_API_URL=http://localhost:5000
```

## Development

Start the development server:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Building for Production

```bash
npm run build
npm run start
```

## Project Structure

```
src/
├── app/                      # Next.js App Router pages
│   ├── (auth)/              # Authentication routes (login, register)
│   └── (dashboard)/         # Dashboard routes with layout
├── components/              
│   ├── layout/              # Layout components (Sidebar, Topbar, ProtectedRoute)
│   ├── ui/                  # Reusable UI components (Button, Input, Modal, etc.)
│   ├── dashboard/           # Dashboard feature components
│   ├── records/             # Records management components
│   └── users/               # User management components
├── hooks/                   # Custom React hooks
├── lib/                     # API client and utilities
├── store/                   # Zustand state management
├── styles/                  # Global styles and theme
└── types/                   # TypeScript type definitions
```

## API Integration

The frontend connects to the backend API with the following endpoints:

### Authentication
- `POST /auth/login` - User login
- `POST /auth/register` - User registration

### Records
- `GET /records` - Get all records (with pagination and filters)
- `GET /records/:id` - Get record by ID
- `POST /records` - Create new record
- `PUT /records/:id` - Update record
- `DELETE /records/:id` - Delete record

### Dashboard
- `GET /dashboard/summary` - Get summary data
- `GET /dashboard/trends` - Get trend data
- `GET /dashboard/category-breakdown` - Get category breakdown

### Users
- `GET /users` - Get all users
- `GET /users/:id` - Get user by ID
- `PUT /users/:id/role` - Update user role
- `PATCH /users/:id/status` - Toggle user status

## Authentication

The app uses JWT tokens for authentication. Tokens are stored in localStorage and automatically included in API requests via an Axios interceptor. If a request returns 401 (Unauthorized), the user is logged out and redirected to the login page.

## Role-Based Permissions

- **Admin**: Full access to all features including user management
- **Analyst**: Can create and edit records
- **User**: Can only view their own records

## Styling

The app uses styled-components with a centralized theme defined in `src/styles/theme.ts`. All components have dark mode support and responsive design.

## Troubleshooting

### API Connection Issues
- Ensure the backend is running on the correct port
- Check that `NEXT_PUBLIC_API_URL` is set correctly in `.env.local`
- Check browser network tab for CORS errors

### Login Issues
- Verify credentials with the backend
- Check browser console for error messages
- Clear localStorage if token is corrupted

### Build Errors
- Run `npm install` to ensure all dependencies are installed
- Clear `.next` folder and rebuild: `rm -rf .next && npm run build`

## License

MIT
