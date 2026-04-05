# 📂 Project Structure & File Descriptions

This document provides a comprehensive list of all key files in the Financial Dashboard project and their purpose.

## 🏢 Backend (Express.js + Prisma)

| File / Directory | Description |
| :--- | :--- |
| `src/server.ts` | Entry point that starts the Express server and connects to the database. |
| `src/app.ts` | Configures Express application, including CORS, JSON parsing, rate limiting, and route mounting. |
| **`src/controllers/`** | **Business logic handlers for API endpoints.** |
| `auth.controller.ts` | Handles user registration, login, and profile retrieval. |
| `record.controller.ts` | Manages CRUD operations for financial records. |
| `user.controller.ts` | Manages user listing, details, and status updates. |
| `category.controller.ts` | Manages financial categories. |
| `dashboard.controller.ts` | Aggregates data for dashboard charts and summaries. |
| **`src/services/`** | **Database interaction logic using Prisma ORM.** |
| `auth.service.ts` | Logic for password hashing, user creation, and JWT generation. |
| `record.service.ts` | Logic for record CRUD, including pagination, searching, and soft deletes. |
| `user.service.ts` | Logic for user management and role assignment. |
| **`src/routes/`** | **API endpoint definitions and middleware application.** |
| `auth.routes.ts` | Defines `/auth` endpoints with validation and documentation. |
| `record.routes.ts` | Defines `/records` endpoints with RBAC (Admin-only delete). |
| `user.routes.ts` | Defines `/users` endpoints for administration. |
| **`src/middleware/`** | **Custom Express middleware.** |
| `authenticate.ts` | Verifies JWT tokens in request headers. |
| `authorize.ts` | Enforces Role-Based Access Control (RBAC). |
| `rate-limit.ts` | Implements API rate limiting to prevent abuse. |
| `validate.ts` | Validates request bodies against Zod schemas. |
| **`src/schemas/`** | **Zod validation schemas for request data.** |
| `auth.schema.ts` | Schemas for login and registration. |
| `record.schema.ts` | Schemas for creating and updating records. |
| **`src/utils/`** | **Helper utilities.** |
| `prisma.ts` | Singleton instance of the Prisma client. |
| `errors.ts` | Custom error classes and global error handling logic. |
| `response.ts` | Standardized API response formatting. |
| `swagger.ts` | Swagger UI configuration and setup. |
| **`src/__tests__/`** | **Automated test suite.** |
| `records.test.ts` | Unit tests for record services with Prisma mocking. |
| **`prisma/`** | **Database Configuration.** |
| `schema.prisma` | Main database schema (models for User, Record, Category). |
| `seed.ts` | Script to populate the database with initial/dummy data. |

---

## 🎨 Frontend (Next.js + styled-components)

| File / Directory | Description |
| :--- | :--- |
| **`src/app/`** | **Next.js App Router pages and layouts.** |
| `layout.tsx` | Root layout with theme provider and styled-components registry. |
| `(auth)/` | Authentication pages (Login, Register). |
| `(dashboard)/` | Main application pages (Dashboard, Records, Users). |
| **`src/components/`** | **Reusable UI components.** |
| `ui/` | Foundational components like Button, Input, Modal, and Badge. |
| `records/` | Feature-specific components like RecordTable and RecordForm. |
| `dashboard/` | Data visualization components (TrendChart, SummaryCard). |
| `layout/` | Structural components like Sidebar and Topbar. |
| **`src/hooks/`** | **Custom React hooks for business logic.** |
| `useAuth.ts` | Manages login/logout flows and user state. |
| `useRecords.ts` | Handles record fetching, searching, and mutations via React Query. |
| `useRole.ts` | Centralized logic for role-based UI permissions (Admin vs Analyst). |
| **`src/lib/`** | **API clients and network configuration.** |
| `axios.ts` | Configures Axios with base URL and auth token interceptors. |
| `records.api.ts` | API methods for interacting with backend record endpoints. |
| **`src/store/`** | **Centralized state management.** |
| `authStore.ts` | Zustand store for persisting user session and tokens. |
| **`src/styles/`** | **Design system and styling.** |
| `theme.ts` | Defines the global color palette, spacing, and typography. |
| `GlobalStyles.ts` | Reset CSS and base element styling. |
| **`src/types/`** | **TypeScript definitions.** |
| `record.types.ts` | Interfaces for Records and transaction categories. |
| `index.ts` | Shared types across the frontend project. |

---

## 📝 Configuration & Documentation

| File | Description |
| :--- | :--- |
| `PROJECT_SUMMARY.md` | High-level summary of features, architecture, and current status. |
| `PROJECT_STRUCTURE.md` | (This file) Complete breakdown of project files. |
| `QUICKSTART.md` | Simplified 3-step guide to get the project running. |
| `SETUP_GUIDE.md` | Comprehensive guide for environment setup and database configuration. |
| `TESTING_GUIDE.md` | Instructions for running and writing tests. |
| `.env` / `.env.local` | Environment secrets and configuration (DB URLs, JWT Secrets). |
| `package.json` | Project dependencies and script definitions. |
