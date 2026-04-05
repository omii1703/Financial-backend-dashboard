# Testing the Financial Dashboard

## Test Scenarios

### 1. Authentication Flow

#### 1.1 Register New User
```
GET http://localhost:3000/register
1. Fill in: Name, Email, Password
2. Click "Register"
Expected: Redirected to /dashboard
Check: Token in localStorage
```

#### 1.2 Login
```
GET http://localhost:3000/login
1. Enter registered email and password
2. Click "Login"
Expected: Redirected to /dashboard
Check: User info in header
```

#### 1.3 Logout
```
Click "Logout" button in top-right
Expected: Redirected to /login
Check: Token removed from localStorage
```

### 2. Dashboard Features

#### 2.1 View Summary Cards
```
Navigate to /dashboard
Expected to see:
- Total Income card
- Total Expense card
- Net Balance card
With current month breakdown
```

#### 2.2 View Trends Chart
```
Navigate to /dashboard
Expected to see:
- Line chart showing income vs expense trends
- Last 6 months of data
- Can switch to bar chart view
```

#### 2.3 View Category Breakdown
```
Navigate to /dashboard
Expected to see:
- Two pie charts (income and expense by category)
- Percentage labels
```

### 3. Records Management

#### 3.1 Create Record (User must have analyst or admin role)
```
Click "+ New Record" on /records page
1. Select Type: Income/Expense/Transfer
2. Enter Amount: 100.50
3. Enter Category: Salary/Groceries/etc
4. Select Date: Current date
5. Enter Description: Payment received
6. Click "Create Record"
Expected: 
- Alert/toast confirming creation
- Redirected back to records list
- New record appears in table
```

#### 3.2 View Records List
```
Navigate to /records
Expected to see:
- Table with columns: Date, Category, Description, Type, Amount
- Color-coded types (green=income, red=expense, blue=transfer)
- Multiple records if available
```

#### 3.3 Filter Records
```
On /records page:
1. Enter Start/End Date
2. Select Type filter
3. Enter Category search
4. Click "Apply Filters"
Expected:
- Table updates to show filtered records
- Results match filter criteria
```

#### 3.4 Reset Filters
```
After applying filters:
1. Click "Reset" button
Expected:
- All filters cleared
- Table shows all records again
```

#### 3.5 Delete Record (Admin only)
```
On /records page, if admin:
1. Click "Delete" action on a record
2. Confirm in modal
Expected:
- Record removed from table
- API request successful
- Remaining records visible
```

### 4. User Management (Admin Only)

#### 4.1 View Users List
```
Admin user navigates to /users
Expected to see:
- Table with all users
- Columns: Name, Email, Role
- Role badges with appropriate colors
```

#### 4.2 View User Details
```
On /users page, click on a user
1. View user information
2. Change role using dropdown
Expected:
- User details page loaded
- Role dropdown functional
- Change is saved to backend
```

#### 4.3 Change User Role
```
On user detail page:
1. Select new role from dropdown
2. Selection saved automatically
Expected:
- Backend updated
- User list updated if navigating back
- Change persists on refresh
```

### 5. Role-Based Access Control

#### 5.1 User Role (VIEW_ONLY)
```
Login as USER role user
Expected:
- Can view dashboard
- Can view records
- Can view users (if allowed)
- Cannot create records
- Cannot edit/delete records
- Cannot manage users
```

#### 5.2 Analyst Role
```
Login as ANALYST role user
Expected:
- Can view dashboard
- Can view records
- Can create records
- Can edit their records
- Cannot delete records
- Cannot manage users
```

#### 5.3 Admin Role
```
Login as ADMIN user
Expected:
- Can view all features
- Can create/edit/delete records
- Can view and manage all users
- Can change user roles
- Can edit all records
```

## Backend API Testing

### Using cURL or Postman

#### 1. Health Check
```bash
curl http://localhost:5000/health
```

#### 2. Register
```bash
curl -X POST http://localhost:5000/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "name": "Test User",
    "password": "password123"
  }'
```

#### 3. Login
```bash
curl -X POST http://localhost:5000/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123"
  }'
```

#### 4. Get Records (with token)
```bash
curl http://localhost:5000/records \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

#### 5. Create Record
```bash
curl -X POST http://localhost:5000/records \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -d '{
    "amount": 100.50,
    "type": "INCOME",
    "category": "Salary",
    "description": "Monthly salary",
    "date": "2024-01-15T00:00:00Z"
  }'
```

## Browser DevTools Testing

### 1. Check Network Requests
1. Open DevTools (F12)
2. Go to Network tab
3. Perform action (login, create record)
4. Click on request in Network tab
5. Check:
   - Request URL and method
   - Request headers (Authorization)
   - Response status (200, 201, 400, 401, 500)
   - Response body (data or error message)

### 2. Check Console Errors
1. Open DevTools (F12)
2. Go to Console tab
3. Perform actions and watch for errors
4. Red errors indicate problems
5. Yellow warnings are usually safe

### 3. Check LocalStorage
1. Open DevTools (F12)
2. Go to Application tab
3. Select LocalStorage > http://localhost:3000
4. Verify authToken is present after login
5. Verify it's cleared after logout

## Performance Testing

### 1. Page Load Time
1. Open DevTools (F12)
2. Go to Performance tab
3. Reload page and record
4. Check page load time (target: < 3 seconds)

### 2. API Response Time
1. Open DevTools (F12)
2. Go to Network tab
3. Check individual API requests
4. Response times should be < 500ms for each request

## Error Scenarios

### 1. Invalid Credentials
```
1. Try login with wrong email/password
Expected: Error message "Invalid credentials"
```

### 2. Network Disconnection
```
1. Turn off network
2. Try to load page
Expected: Error message about connection
```

### 3. Unauthorized Access
```
1. Try to access /users as non-admin
Expected: Redirect to dashboard or error
```

### 4. Validation Errors
```
1. On create record form, leave required fields empty
2. Try to submit
Expected: Error messages under each field
```

## Test Data

### Sample Users
- **Admin**: admin@example.com / password
- **Analyst**: analyst@example.com / password  
- **User**: user@example.com / password

### Sample Records
- Income: Salary - $3000
- Expense: Groceries - $150
- Expense: Rent - $1200
- Transfer: Savings - $500

## Checklist

- [ ] Backend starts without errors
- [ ] Frontend starts without errors
- [ ] Can register new user
- [ ] Can login with registered user
- [ ] Dashboard loads with data
- [ ] Can create new record
- [ ] Records appear in list
- [ ] Can filter records
- [ ] Can delete record (admin)
- [ ] User management works (admin)
- [ ] Role-based access works
- [ ] No console errors on pages
- [ ] All API requests return correct status codes
- [ ] Tokens work correctly
- [ ] Logout clears user data

## Debugging Tips

1. **Check Backend Logs**: Watch console output when making requests
2. **Check Frontend Logs**: Open DevTools Console tab
3. **Use Prisma Studio**: `npx prisma studio` to see database
4. **Check Response Body**: Network tab > Response shows actual data
5. **Verify URLs**: Ensure API URLs match backend routes

## Success Criteria

- All pages load without errors
- All API calls return expected data
- User authentication works correctly
- Role-based access is enforced
- All CRUD operations work
- Filtering and pagination work
- No console errors or warnings
- Responsive design on mobile devices
