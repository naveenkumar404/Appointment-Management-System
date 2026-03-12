# Deployment Guide for Appointment Scheduling System

## Project Overview
A professional full-stack appointment scheduling system (like Calendly) with:
- User authentication and management
- Appointment slot creation and booking
- Admin panel for complete system management
- MongoDB database integration
- Real-time updates and notifications

## Deployment Options

### Option 1: Deploy on Mattr (Recommended by UPTIQ.AI)

1. **Visit**: https://build.withmattr.ai
2. **Create Account**: Sign up or login
3. **Create New Project**: Follow their deployment process
4. **Upload Code**: Push your code to their platform
5. **Configure Environment**: Set up MongoDB connection
6. **Get Live Link**: Copy the deployed app URL

### Option 2: Deploy on Vercel + Render

#### A. Deploy Backend on Render

1. **Create Render Account**: https://render.com
2. **Create New Web Service**:
   - Connect your GitHub repository (or upload code)
   - Select "Node" environment
   - Build Command: `cd server && npm install`
   - Start Command: `cd server && npm start`
   
3. **Add Environment Variables**:
   ```
   MONGO_URI=your_mongodb_connection_string
   JWT_SECRET=your_secret_key
   PORT=5000
   ```

4. **Create MongoDB Database**:
   - Use MongoDB Atlas (free tier): https://www.mongodb.com/cloud/atlas
   - Create cluster and get connection string
   - Add to Render environment variables

5. **Deploy**: Click "Create Web Service"
6. **Note Backend URL**: e.g., `https://your-app.onrender.com`

#### B. Deploy Frontend on Vercel

1. **Create Vercel Account**: https://vercel.com
2. **Import Project**: Connect GitHub or upload code
3. **Configure**:
   - Framework: Create React App
   - Root Directory: `client`
   - Build Command: `npm run build`
   - Output Directory: `build`

4. **Add Environment Variable**:
   ```
   REACT_APP_API_URL=https://your-backend-url.onrender.com
   ```

5. **Update API Calls**: In client code, replace `/api/` with `${process.env.REACT_APP_API_URL}/api/`

6. **Deploy**: Click "Deploy"
7. **Get Live URL**: e.g., `https://your-app.vercel.app`

### Option 3: Deploy on Heroku (Full-Stack)

1. **Install Heroku CLI**: https://devcenter.heroku.com/articles/heroku-cli
2. **Login**: `heroku login`
3. **Create App**: `heroku create your-app-name`
4. **Add MongoDB**: 
   ```bash
   heroku addons:create mongolab:sandbox
   ```
5. **Set Environment Variables**:
   ```bash
   heroku config:set JWT_SECRET=your_secret_key
   ```
6. **Deploy**:
   ```bash
   git push heroku main
   ```
7. **Open App**: `heroku open`

## Pre-Deployment Checklist

### 1. Update Configuration Files

**server/.env** (for production):
```env
MONGO_URI=your_production_mongodb_uri
JWT_SECRET=your_production_secret_key
PORT=5000
NODE_ENV=production
```

**client/package.json** (update proxy for production):
Remove or update the proxy setting for production deployment.

### 2. Create Production Build

```bash
# Build client
cd client
npm run build

# Test server
cd ../server
npm start
```

### 3. Seed Admin User

Before deploying, ensure admin user is created:
```bash
cd server
node seedAdmin.js
```

### 4. Test Locally

1. Start MongoDB: `brew services start mongodb-community`
2. Start Server: `cd server && npm start`
3. Start Client: `cd client && npm start`
4. Test all features:
   - User registration/login
   - Create appointments
   - Book appointments
   - Admin login and management
   - All CRUD operations

## Environment Variables Needed

### Backend (.env)
```
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/appointments
JWT_SECRET=your_super_secret_jwt_key_here
PORT=5000
```

### Frontend (if needed)
```
REACT_APP_API_URL=https://your-backend-url.com
```

## MongoDB Atlas Setup (Free Cloud Database)

1. **Create Account**: https://www.mongodb.com/cloud/atlas
2. **Create Cluster**: Choose free tier (M0)
3. **Create Database User**: 
   - Username: your_username
   - Password: your_password
4. **Whitelist IP**: Add `0.0.0.0/0` (allow from anywhere)
5. **Get Connection String**: 
   ```
   mongodb+srv://username:password@cluster.mongodb.net/appointments?retryWrites=true&w=majority
   ```
6. **Replace** in your .env file

## Post-Deployment Steps

1. **Test Live App**:
   - Register a new user
   - Create appointments
   - Test booking flow
   - Login to admin panel
   - Test all admin features

2. **Create Demo Accounts**:
   - User: demo@example.com / demo123
   - Admin: admin@admin.com / admin123

3. **Take Screenshots**:
   - Login page
   - Dashboard
   - Appointment creation
   - Admin panel
   - Mobile view

## Submission Checklist

Before submitting to UPTIQ.AI:

- [ ] App is deployed and accessible via live URL
- [ ] All features are working (no errors)
- [ ] Database is connected and working
- [ ] Admin panel is accessible
- [ ] Mobile responsive design works
- [ ] No console errors in browser
- [ ] README.md is updated with:
  - Project description
  - Features list
  - Tech stack
  - Live demo link
  - Admin credentials
  - Screenshots

## Submit Your Project

1. **Get Live URL**: Copy your deployed app URL
2. **Go to**: https://withmattr.ai/careers
3. **Submit**: Paste your live app link
4. **Deadline**: 13 March 2026, 11 PM

## Troubleshooting

### Issue: CORS Errors
**Solution**: Add CORS configuration in server/index.js:
```javascript
app.use(cors({
  origin: ['https://your-frontend-url.com'],
  credentials: true
}));
```

### Issue: MongoDB Connection Failed
**Solution**: 
- Check connection string is correct
- Verify IP whitelist includes 0.0.0.0/0
- Ensure database user has read/write permissions

### Issue: Environment Variables Not Working
**Solution**:
- Verify all env vars are set in deployment platform
- Restart the application after adding env vars
- Check for typos in variable names

## Demo Credentials for Reviewers

Include these in your README:

**User Account:**
```
Email: demo@example.com
Password: demo123
```

**Admin Account:**
```
Email: admin@admin.com
Password: admin123
```

## Features to Highlight

When submitting, emphasize:
1. ✅ Full authentication system
2. ✅ Professional UI/UX design
3. ✅ Complete appointment management
4. ✅ Admin panel with user management
5. ✅ Activity logging and audit trail
6. ✅ Multiple appointment types
7. ✅ Real-time updates
8. ✅ Mobile responsive
9. ✅ MongoDB database integration
10. ✅ Secure password hashing

## Support

If you face issues:
1. Check deployment platform logs
2. Verify all environment variables
3. Test API endpoints individually
4. Check MongoDB connection

Good luck with your submission! 🚀
