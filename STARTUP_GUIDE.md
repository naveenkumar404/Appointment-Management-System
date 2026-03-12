# Complete Startup Guide

## Prerequisites
- MongoDB installed and running
- Node.js installed
- All dependencies installed

## Step-by-Step Startup

### 1. Start MongoDB (if not already running)
```bash
# Check if MongoDB is running
pgrep -x mongod

# If not running, start it
brew services start mongodb-community

# Verify it's running
mongosh --eval "db.adminCommand('ping')"
```

### 2. Start the Backend Server

Open a new terminal window:

```bash
# Navigate to server directory
cd server

# Install dependencies (if not done)
npm install

# Start the server
npm start
```

**Expected Output:**
```
✅ MongoDB connected successfully
📊 Database: appointments
🚀 Server running on port 5000
```

**Keep this terminal open!** The server needs to keep running.

### 3. Start the Frontend Client

Open another terminal window:

```bash
# Navigate to client directory
cd client

# Install dependencies (if not done)
npm install

# Start the client
npm start
```

**Expected Output:**
```
Compiled successfully!

You can now view appointment-scheduler-client in the browser.

  Local:            http://localhost:3000
  On Your Network:  http://192.168.x.x:3000
```

The browser should automatically open to `http://localhost:3000`

### 4. Access the Application

#### User Access:
- **Login**: `http://localhost:3000/login`
- **Register**: `http://localhost:3000/register`
- **Dashboard**: `http://localhost:3000/dashboard` (after login)

#### Admin Access:
- **Admin Login**: `http://localhost:3000/admin/login`
- **Admin Dashboard**: `http://localhost:3000/admin/dashboard` (after login)

**Admin Credentials:**
```
Email: admin@admin.com
Password: admin123
```

## Troubleshooting

### Issue: "Cannot POST /api/admin/login"

**Cause**: Server not restarted after adding admin routes

**Solution**:
1. Stop the server (Ctrl+C in server terminal)
2. Restart: `npm start`

### Issue: "Invalid credentials" for admin login

**Cause**: Server not loading admin routes

**Solution**:
1. Verify admin user exists:
   ```bash
   cd server
   node testAdminLogin.js
   ```
2. Restart the server
3. Try logging in again

### Issue: MongoDB connection error

**Cause**: MongoDB not running

**Solution**:
```bash
brew services start mongodb-community
```

### Issue: Port already in use

**Cause**: Another process using port 5000 or 3000

**Solution**:
```bash
# Find and kill process on port 5000
lsof -ti:5000 | xargs kill -9

# Find and kill process on port 3000
lsof -ti:3000 | xargs kill -9
```

### Issue: Module not found errors

**Cause**: Dependencies not installed

**Solution**:
```bash
# In server directory
cd server
npm install

# In client directory
cd client
npm install
```

## Verification Checklist

Before trying to login, verify:

- [ ] MongoDB is running
  ```bash
  pgrep -x mongod
  ```

- [ ] Server is running on port 5000
  ```bash
  curl http://localhost:5000/api/auth/login
  # Should return HTML (not connection refused)
  ```

- [ ] Client is running on port 3000
  ```bash
  curl http://localhost:3000
  # Should return HTML
  ```

- [ ] Admin user exists in database
  ```bash
  cd server
  node testAdminLogin.js
  ```

## Quick Start (All in One)

If everything is already set up:

```bash
# Terminal 1 - Start MongoDB (if needed)
brew services start mongodb-community

# Terminal 2 - Start Server
cd server && npm start

# Terminal 3 - Start Client
cd client && npm start
```

Then access:
- User Login: http://localhost:3000/login
- Admin Login: http://localhost:3000/admin/login

## Database Collections

Your MongoDB database should have:
- `users` - User accounts
- `appointments` - All appointments
- `admins` - Admin accounts
- `adminactions` - Admin activity logs

Verify:
```bash
mongosh appointments --eval "db.getCollectionNames()"
```

## Default Accounts

### Admin Account
```
Email: admin@admin.com
Password: admin123
```

### Test User Account (if you created one)
```
Email: [your registered email]
Password: [your password]
```

## Important Notes

1. **Always restart the server** after making backend changes
2. **Keep both terminals open** (server and client)
3. **MongoDB must be running** before starting the server
4. **Use different terminals** for server and client
5. **Admin and user logins are separate** - use correct URL

## Need Help?

Run the test scripts:
```bash
# Test admin login
cd server
node testAdminLogin.js

# Test MongoDB connection
mongosh appointments --eval "db.adminCommand('ping')"
```

Check server logs for error messages in the server terminal.
