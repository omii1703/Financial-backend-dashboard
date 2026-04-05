# 🚀 Quick Start Guide

## 60-Second Setup

### Terminal 1: Backend
```bash
cd backend
npm install
npm run prisma:migrate
npm run dev
# Wait for: "Server running on port 5000"
```

### Terminal 2: Frontend
```bash
cd frontend
npm install
npm run dev
# Wait for: "ready - started server on 0.0.0.0:3000"
```

### Browser
Open: **http://localhost:3000**

You now have a fully functional financial dashboard! 🎉

## Default Test Account

Register a new account or use sample credentials if seeded:
- **Email**: test@example.com
- **Password**: password123

## First Steps

1. **Login** - Register or login
2. **Create a Record** - Click "+ New Record" to add income/expense
3. **View Dashboard** - See your financial summary and charts
4. **Explore** - Navigate records, view trends, manage users (if admin)

## Key URLs

| Path | Purpose |
|------|---------|
| http://localhost:3000 | Frontend Home |
| http://localhost:3000/login | Login Page |
| http://localhost:3000/dashboard | Main Dashboard |
| http://localhost:3000/records | Records Management |
| http://localhost:3000/users | User Management (Admin) |
| http://localhost:5000 | Backend API |
| http://localhost:5000/health | API Health Check |

## Useful Commands

### Backend
```bash
npm run dev          # Start dev server
npm run build        # Build for production
npm run test         # Run tests
npm run seed         # Seed database with sample data
npx prisma studio   # Open database inspector
```

### Frontend
```bash
npm run dev          # Start dev server
npm run build        # Build for production
npm run lint         # Check code style
npm run typecheck    # Check types
```

## Troubleshooting

| Issue | Solution |
|-------|----------|
| **Cannot connect to API** | Verify backend is running on port 5000 and `NEXT_PUBLIC_API_URL=http://localhost:5000` |
| **Login fails** | Check backend logs, verify user exists in database |
| **Blank dashboard** | Check browser console for errors, verify API responses |
| **Database errors** | Run `npm run prisma:migrate` in backend, ensure PostgreSQL is running |

## Architecture at a Glance

```
Frontend (Next.js) ←→ Backend (Express) ←→ Database (PostgreSQL)
    :3000                 :5000
```

## Full Documentation

- 📖 [PROJECT_SUMMARY.md](./PROJECT_SUMMARY.md) - Complete project overview
- 📚 [SETUP_GUIDE.md](./SETUP_GUIDE.md) - Detailed setup instructions
- 🧪 [TESTING_GUIDE.md](./TESTING_GUIDE.md) - Testing scenarios
- 📝 [frontend/README.md](./frontend/README.md) - Frontend documentation

## Next Steps

1. Read [SETUP_GUIDE.md](./SETUP_GUIDE.md) for detailed configuration
2. Check [TESTING_GUIDE.md](./TESTING_GUIDE.md) to test all features
3. Review [PROJECT_SUMMARY.md](./PROJECT_SUMMARY.md) for architecture details
4. Start customizing the application for your needs!

---

**Questions?** Check the troubleshooting section or review the full documentation. Happy coding! 🚀
