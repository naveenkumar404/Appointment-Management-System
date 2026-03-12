# Simple Mattr Deployment Guide for UPTIQ.AI

## What You Need to Do

According to your email, you need to:
1. Build your app on **Build.withmattr.ai**
2. Get a live URL
3. Submit it at **https://withmattr.ai/careers**

## Step-by-Step Deployment on Mattr

### Step 1: Go to Mattr Platform
1. Open your browser
2. Go to: **https://build.withmattr.ai**
3. Create an account or login

### Step 2: Create New Project
1. Click "New Project" or "Create App"
2. Give it a name: "Appointment-Scheduler"
3. Select "Full Stack" or "MERN Stack" if available

### Step 3: Upload Your Code

**Option A: Upload Files Directly**
1. Look for "Upload Files" or "Import Project" button
2. Zip your entire project folder (both client and server)
3. Upload the zip file

**Option B: Connect GitHub (Recommended)**
1. Push your code to GitHub first:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin YOUR_GITHUB_URL
   git push -u origin main
   ```
2. On Mattr, click "Import from GitHub"
3. Select your repository

### Step 4: Configure Environment Variables

In Mattr dashboard, add these environment variables:

```
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/appointments
JWT_SECRET=your_secret_key_here_12345
PORT=5000
NODE_ENV=production
```

**Important**: You need MongoDB Atlas (free cloud database)

### Step 5: Set Build Configuration

If Mattr asks for build settings:

**Backend:**
- Build Command: `cd server && npm install`
- Start Command: `cd server && npm start`
- Port: 5000

**Frontend:**
- Build Command: `cd client && npm install && npm run build`
- Output Directory: `client/build`

### Step 6: Deploy
1. Click "Deploy" button
2. Wait for deployment (5-10 minutes)
3. You'll get a live URL like: `https://your-app.withmattr.ai`

### Step 7: Test Your Live App
1. Open the live URL
2. Test user registration
3. Test login
4. Test admin panel (admin@admin.com / admin123)

### Step 8: Submit
1. Copy your live URL
2. Go to: **https://withmattr.ai/careers**
3. Paste your URL
4. Submit before deadline: **13 March 2026, 11 PM**

---

## Alternative: If Mattr Doesn't Work

If you can't deploy on Mattr, use these alternatives:

### Option 1: Vercel (Frontend) + Render (Backend)

**A. Deploy Backend on Render:**
1. Go to https://render.com
2. Sign up/Login
3. Click "New +" → "Web Service"
4. Connect GitHub or upload code
5. Settings:
   - Name: appointment-backend
   - Environment: Node
   - Build Command: `cd server && npm install`
   - Start Command: `cd server && npm start`
6. Add Environment Variables (same as above)
7. Click "Create Web Service"
8. Copy the backend URL (e.g., `https://appointment-backend.onrender.com`)

**B. Deploy Frontend on Vercel:**
1. Go to https://vercel.com
2. Sign up/Login
3. Click "New Project"
4. Import from GitHub or upload
5. Settings:
   - Framework: Create React App
   - Root Directory: `client`
   - Build Command: `npm run build`
   - Output Directory: `build`
6. Add Environment Variable:
   ```
   REACT_APP_API_URL=https://your-backend-url.onrender.com
   ```
7. Deploy
8. Get your live URL

**C. Update Frontend to Use Backend URL:**

Before deploying frontend, update `client/src/pages/Login.js` and all API calls:

Change:
```javascript
axios.post('/api/auth/login', formData)
```

To:
```javascript
axios.post(`${process.env.REACT_APP_API_URL}/api/auth/login`, formData)
```

### Option 2: Heroku (Full Stack)

1. Install Heroku CLI: https://devcenter.heroku.com/articles/heroku-cli
2. Login: `heroku login`
3. Create app: `heroku create your-app-name`
4. Add MongoDB: `heroku addons:create mongolab:sandbox`
5. Set environment variables:
   ```bash
   heroku config:set JWT_SECRET=your_secret_key
   ```
6. Deploy:
   ```bash
   git push heroku main
   ```
7. Open: `heroku open`

---

## MongoDB Atlas Setup (Required for All Options)

You need a cloud database. Here's how to set it up:

### Step 1: Create MongoDB Atlas Account
1. Go to: https://www.mongodb.com/cloud/atlas
2. Sign up for free
3. Click "Build a Database"
4. Choose "FREE" (M0 Sandbox)
5. Select a cloud provider (AWS recommended)
6. Choose a region close to you
7. Click "Create Cluster"

### Step 2: Create Database User
1. Go to "Database Access" in left menu
2. Click "Add New Database User"
3. Username: `admin`
4. Password: Create a strong password (save it!)
5. User Privileges: "Read and write to any database"
6. Click "Add User"

### Step 3: Whitelist IP Address
1. Go to "Network Access" in left menu
2. Click "Add IP Address"
3. Click "Allow Access from Anywhere" (0.0.0.0/0)
4. Click "Confirm"

### Step 4: Get Connection String
1. Go to "Database" in left menu
2. Click "Connect" on your cluster
3. Choose "Connect your application"
4. Copy the connection string
5. Replace `<password>` with your actual password
6. Replace `myFirstDatabase` with `appointments`

Example:
```
mongodb+srv://admin:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/appointments?retryWrites=true&w=majority
```

---

## Quick Checklist Before Deployment

- [ ] MongoDB Atlas database created
- [ ] Connection string obtained
- [ ] Admin user seeded (run `node server/seedAdmin.js`)
- [ ] All code tested locally
- [ ] Environment variables ready
- [ ] GitHub repository created (if using)

---

## Troubleshooting

### Issue: "Cannot connect to database"
**Solution**: Check MongoDB connection string, ensure IP is whitelisted

### Issue: "Module not found"
**Solution**: Make sure package.json includes all dependencies

### Issue: "CORS error"
**Solution**: Update CORS configuration in server/index.js:
```javascript
app.use(cors({
  origin: 'https://your-frontend-url.com',
  credentials: true
}));
```

### Issue: "Build failed"
**Solution**: Check build logs, ensure all dependencies are in package.json

---

## What to Submit

**Required:**
- Live app URL (must be accessible)

**In your submission, mention:**
- User demo: demo@example.com / demo123
- Admin access: admin@admin.com / admin123

---

## Timeline

- **Now**: Set up MongoDB Atlas
- **Today**: Deploy on Mattr or alternative
- **Test**: Verify all features work
- **Submit**: Before 13 March 2026, 11 PM

---

## Need Help?

If you're stuck:
1. Check platform documentation
2. Look at deployment logs for errors
3. Verify environment variables are set
4. Test database connection

**Remember**: The goal is to get a working live URL that you can submit!

Good luck! 🚀
