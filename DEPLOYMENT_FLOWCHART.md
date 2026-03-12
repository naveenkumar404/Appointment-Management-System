# Deployment Flowchart - Visual Guide

## 🎯 Your Goal
Get a live URL → Submit at https://withmattr.ai/careers → Before 13 March 2026, 11 PM

---

## 📊 Deployment Flow

```
START
  ↓
┌─────────────────────────────────┐
│ 1. Setup MongoDB Atlas          │
│    (Cloud Database)             │
│    ✓ Create free account        │
│    ✓ Create cluster             │
│    ✓ Get connection string      │
└─────────────────────────────────┘
  ↓
┌─────────────────────────────────┐
│ 2. Choose Deployment Platform   │
│                                 │
│  Option A: Mattr (Recommended)  │
│  Option B: Vercel + Render      │
│  Option C: Heroku               │
└─────────────────────────────────┘
  ↓
┌─────────────────────────────────┐
│ 3. Deploy Your Application      │
│    ✓ Upload code                │
│    ✓ Set environment variables  │
│    ✓ Configure build settings   │
│    ✓ Click Deploy               │
└─────────────────────────────────┘
  ↓
┌─────────────────────────────────┐
│ 4. Get Live URL                 │
│    Example:                     │
│    https://your-app.mattr.ai    │
└─────────────────────────────────┘
  ↓
┌─────────────────────────────────┐
│ 5. Test Live Application        │
│    ✓ Register user              │
│    ✓ Login                      │
│    ✓ Create appointment         │
│    ✓ Test admin panel           │
└─────────────────────────────────┘
  ↓
┌─────────────────────────────────┐
│ 6. Submit to UPTIQ.AI           │
│    Go to:                       │
│    https://withmattr.ai/careers │
│    Paste your live URL          │
└─────────────────────────────────┘
  ↓
END - DONE! ✅
```

---

## 🔄 Detailed Process for Each Platform

### Option A: Mattr Platform (Recommended by UPTIQ.AI)

```
Step 1: Go to Build.withmattr.ai
   ↓
Step 2: Create Account/Login
   ↓
Step 3: Click "New Project"
   ↓
Step 4: Upload Code or Connect GitHub
   ↓
Step 5: Add Environment Variables
   • MONGO_URI
   • JWT_SECRET
   • PORT=5000
   • NODE_ENV=production
   ↓
Step 6: Configure Build
   Backend: npm install → npm start
   Frontend: npm run build
   ↓
Step 7: Click "Deploy"
   ↓
Step 8: Wait 5-10 minutes
   ↓
Step 9: Get Live URL ✅
```

### Option B: Vercel + Render (Alternative)

```
BACKEND (Render.com)
   ↓
1. Create Web Service
   ↓
2. Connect GitHub/Upload
   ↓
3. Set Build Command:
   cd server && npm install
   ↓
4. Set Start Command:
   cd server && npm start
   ↓
5. Add Environment Variables
   ↓
6. Deploy
   ↓
7. Copy Backend URL
   ↓
   
FRONTEND (Vercel.com)
   ↓
1. New Project
   ↓
2. Import from GitHub
   ↓
3. Root Directory: client
   ↓
4. Build Command: npm run build
   ↓
5. Add Environment Variable:
   REACT_APP_API_URL=backend-url
   ↓
6. Deploy
   ↓
7. Get Frontend URL ✅
```

---

## 🗄️ MongoDB Atlas Setup Flow

```
Step 1: Go to mongodb.com/cloud/atlas
   ↓
Step 2: Sign Up (Free)
   ↓
Step 3: Create Cluster
   • Choose FREE tier (M0)
   • Select AWS
   • Choose region
   ↓
Step 4: Create Database User
   • Username: admin
   • Password: [create strong password]
   • Role: Read/Write
   ↓
Step 5: Whitelist IP
   • Add IP: 0.0.0.0/0
   • (Allow from anywhere)
   ↓
Step 6: Get Connection String
   • Click "Connect"
   • Choose "Connect your application"
   • Copy connection string
   • Replace <password> with your password
   • Replace database name with "appointments"
   ↓
Connection String Ready ✅
Example:
mongodb+srv://admin:PASSWORD@cluster0.xxxxx.mongodb.net/appointments
```

---

## 📝 Environment Variables Checklist

```
Required Variables:
┌──────────────────────────────────────────────┐
│ MONGO_URI                                    │
│ Value: mongodb+srv://...                     │
│ Where: MongoDB Atlas connection string       │
├──────────────────────────────────────────────┤
│ JWT_SECRET                                   │
│ Value: any_random_string_12345               │
│ Where: Create your own secret key            │
├──────────────────────────────────────────────┤
│ PORT                                         │
│ Value: 5000                                  │
│ Where: Backend server port                   │
├──────────────────────────────────────────────┤
│ NODE_ENV                                     │
│ Value: production                            │
│ Where: Environment setting                   │
└──────────────────────────────────────────────┘
```

---

## ✅ Pre-Deployment Checklist

```
Before deploying, verify:

□ MongoDB Atlas account created
□ Database cluster is running
□ Connection string obtained
□ Admin user seeded locally (node server/seedAdmin.js)
□ All features tested locally
□ Code pushed to GitHub (if using)
□ Environment variables prepared
□ package.json has all dependencies
```

---

## 🧪 Testing Flow After Deployment

```
1. Open Live URL
   ↓
2. Test User Registration
   • Register new account
   • Verify email validation
   ↓
3. Test User Login
   • Login with credentials
   • Check dashboard loads
   ↓
4. Test Appointments
   • Create appointment slot
   • Verify it appears in list
   ↓
5. Test Booking
   • Use booking link
   • Book an appointment
   ↓
6. Test Admin Panel
   • Go to /admin/login
   • Login: admin@admin.com / admin123
   • Check users list
   • Check appointments list
   ↓
All Tests Pass? ✅
   ↓
Ready to Submit!
```

---

## 🚨 Common Issues & Solutions

```
Issue: "Cannot connect to database"
   ↓
Solution:
   • Check MongoDB connection string
   • Verify IP whitelist (0.0.0.0/0)
   • Ensure password is correct
   • Check database name is "appointments"

─────────────────────────────────────

Issue: "Build failed"
   ↓
Solution:
   • Check deployment logs
   • Verify all dependencies in package.json
   • Ensure build commands are correct
   • Check for syntax errors

─────────────────────────────────────

Issue: "CORS error"
   ↓
Solution:
   • Update CORS in server/index.js
   • Add frontend URL to allowed origins
   • Restart backend server

─────────────────────────────────────

Issue: "Admin login not working"
   ↓
Solution:
   • Run: node server/seedAdmin.js
   • Verify admin exists in database
   • Check JWT_SECRET is set
   • Restart server
```

---

## 📅 Timeline

```
Day 1 (Today)
   ↓
   • Setup MongoDB Atlas (30 min)
   • Choose deployment platform (10 min)
   • Start deployment (1 hour)
   ↓
Day 2
   ↓
   • Complete deployment
   • Test thoroughly
   • Fix any issues
   ↓
Before Deadline (13 March 2026, 11 PM)
   ↓
   • Final testing
   • Submit at withmattr.ai/careers
   ↓
DONE! ✅
```

---

## 🎯 Final Submission

```
What to Submit:
┌──────────────────────────────────────┐
│ Live App URL                         │
│ Example:                             │
│ https://your-app.mattr.ai            │
│                                      │
│ Where to Submit:                     │
│ https://withmattr.ai/careers         │
│                                      │
│ Include in README:                   │
│ • Demo user credentials              │
│ • Admin credentials                  │
│ • Features list                      │
└──────────────────────────────────────┘
```

---

## 💡 Quick Tips

1. **Start with MongoDB Atlas** - You need this for all deployment options
2. **Test locally first** - Make sure everything works before deploying
3. **Use Mattr if possible** - It's what UPTIQ.AI recommends
4. **Keep credentials safe** - Don't commit .env files
5. **Test after deployment** - Always verify the live app works
6. **Submit early** - Don't wait until the last minute

---

## 📞 Need Help?

If stuck at any step:
1. Check the platform's documentation
2. Look at deployment logs for errors
3. Verify environment variables
4. Test database connection
5. Review MATTR_DEPLOYMENT_SIMPLE.md

**Remember**: The goal is a working live URL that you can submit!

Good luck! 🚀
