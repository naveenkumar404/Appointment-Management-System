# 🚀 DEPLOY NOW - Mattr Deployment (30 Minutes)

**Deadline**: March 13, 2026, 11 PM  
**Current Time**: You need to act NOW!

---

## ⚡ FASTEST PATH TO DEPLOYMENT

### Step 1: MongoDB Atlas Setup (10 min) - DO THIS FIRST!

1. **Go to**: https://www.mongodb.com/cloud/atlas/register
2. **Sign up** with Google (fastest)
3. **Create Database**:
   - Click "Build a Database"
   - Choose **FREE** (M0)
   - Click "Create"
4. **Create User**:
   - Username: `admin`
   - Password: Create strong password (SAVE IT!)
   - Click "Create User"
5. **Network Access**:
   - Click "Network Access" (left menu)
   - Click "Add IP Address"
   - Click "Allow Access from Anywhere" (0.0.0.0/0)
   - Click "Confirm"
6. **Get Connection String**:
   - Go back to "Database"
   - Click "Connect"
   - Choose "Connect your application"
   - Copy the string
   - Replace `<password>` with your actual password
   - Add `/appointments` at the end

**Your connection string should look like**:
```
mongodb+srv://admin:YourPassword123@cluster0.xxxxx.mongodb.net/appointments?retryWrites=true&w=majority
```

**SAVE THIS STRING!** ✅

---

### Step 2: Deploy on Mattr (15 min)

#### Option A: Direct Upload to Mattr

1. **Zip your project**:
   ```bash
   # In your project root
   zip -r appointment-scheduler.zip . -x "node_modules/*" -x "client/node_modules/*" -x "server/node_modules/*" -x ".git/*"
   ```

2. **Go to**: https://build.withmattr.ai

3. **Create Account/Login**

4. **Create New Project**:
   - Click "New Project" or "Create App"
   - Name: "Appointment-Scheduler-UPTIQ"
   - Type: Full Stack / MERN

5. **Upload**:
   - Upload your zip file
   - OR connect GitHub (if you have repo)

6. **Configure Environment Variables**:
   ```
   MONGO_URI=mongodb+srv://admin:YourPassword@cluster0.xxxxx.mongodb.net/appointments
   JWT_SECRET=uptiq_secret_key_2026_naveen
   PORT=5000
   NODE_ENV=production
   ```

7. **Build Settings** (if asked):
   - **Backend**:
     - Build: `cd server && npm install`
     - Start: `cd server && npm start`
     - Port: 5000
   
   - **Frontend**:
     - Build: `cd client && npm install && npm run build`
     - Output: `client/build`

8. **Deploy**: Click "Deploy" button

9. **Wait**: 5-10 minutes

10. **Get URL**: Copy your live URL (e.g., `https://your-app.mattr.ai`)

---

#### Option B: If Mattr Doesn't Work - Use Render + Vercel (20 min)

**Backend on Render**:

1. Go to https://render.com
2. Sign up with GitHub
3. Click "New +" → "Web Service"
4. Connect your GitHub repo (or upload)
5. Settings:
   - Name: `appointment-backend-uptiq`
   - Environment: `Node`
   - Build Command: `cd server && npm install`
   - Start Command: `cd server && npm start`
6. Environment Variables:
   ```
   MONGO_URI=your_mongodb_connection_string
   JWT_SECRET=uptiq_secret_key_2026_naveen
   PORT=5000
   ```
7. Click "Create Web Service"
8. **SAVE BACKEND URL**: e.g., `https://appointment-backend-uptiq.onrender.com`

**Frontend on Vercel**:

1. Go to https://vercel.com
2. Sign up with GitHub
3. Click "New Project"
4. Import your repo
5. Settings:
   - Root Directory: `client`
   - Framework: Create React App
   - Build Command: `npm run build`
   - Output Directory: `build`
6. Environment Variable:
   ```
   REACT_APP_API_URL=https://appointment-backend-uptiq.onrender.com
   ```
7. Click "Deploy"
8. **SAVE FRONTEND URL**: This is your submission URL!

---

### Step 3: Seed Admin User (5 min)

**If deploying on Mattr**:
- Mattr should run seed automatically
- Or use their console to run: `node server/seedAdmin.js`

**If using Render**:
1. Go to Render dashboard
2. Click on your service
3. Go to "Shell" tab
4. Run: `node seedAdmin.js`

**Admin Credentials**:
- Email: `admin@admin.com`
- Password: `admin123`

---

### Step 4: Test Your App (3 min)

1. **Open your live URL**
2. **Test User Flow**:
   - Click "Register"
   - Create account: test@test.com / test123
   - Login
   - Create an appointment
3. **Test Admin**:
   - Go to: `your-url/admin/login`
   - Login: admin@admin.com / admin123
   - Check dashboard

**Everything works?** ✅ Proceed to submit!

---

### Step 5: Submit to UPTIQ.AI (2 min)

1. **Copy** your live URL
2. **Go to**: https://withmattr.ai/careers
3. **Fill form** with:
   - Your details
   - Project: Appointment Scheduling System
   - Live URL: [paste your URL]
   - Demo credentials:
     - User: demo@example.com / demo123
     - Admin: admin@admin.com / admin123
4. **Submit**

**DONE!** 🎉

---

## 🆘 TROUBLESHOOTING

### "Can't connect to MongoDB"
- Check MongoDB Atlas Network Access
- Ensure 0.0.0.0/0 is whitelisted
- Verify connection string has correct password

### "Build Failed"
- Check deployment logs
- Ensure all dependencies in package.json
- Try deploying again

### "CORS Error"
- Update server/index.js CORS config
- Add your frontend URL to allowed origins

### "Admin login not working"
- Run seed script manually
- Check MongoDB has admin user
- Verify JWT_SECRET is set

---

## 📋 DEPLOYMENT CHECKLIST

Before submitting:
- [ ] MongoDB Atlas created and connection string saved
- [ ] Project deployed (Mattr or Render+Vercel)
- [ ] Live URL accessible
- [ ] Can register new user
- [ ] Can login
- [ ] Can create appointment
- [ ] Admin panel works (admin@admin.com / admin123)
- [ ] Submitted at withmattr.ai/careers

---

## ⏰ TIME BREAKDOWN

- MongoDB Setup: 10 minutes
- Mattr Deployment: 15 minutes
- Testing: 3 minutes
- Submission: 2 minutes
- **Total: 30 minutes**

---

## 🎯 WHAT TO SUBMIT

**Required**:
- Live app URL (must be publicly accessible)

**Example**:
```
https://appointment-scheduler-uptiq.mattr.ai
```

**Where**:
```
https://withmattr.ai/careers
```

**Deadline**:
```
March 13, 2026, 11:00 PM
```

---

## 💡 IMPORTANT NOTES

1. **Start NOW** - Don't wait!
2. **Test locally first** - Make sure it works
3. **Save all URLs** - Backend, frontend, MongoDB
4. **Take screenshots** - Document your working app
5. **Submit early** - Don't risk missing deadline

---

## 📞 NEED HELP?

**If Mattr is confusing**:
- Use Render + Vercel (Option B above)
- Both are free and reliable
- Takes 20 minutes total

**If stuck on MongoDB**:
- Follow Step 1 carefully
- Must whitelist 0.0.0.0/0
- Connection string must include password

**If deployment fails**:
- Check logs for errors
- Verify environment variables
- Try redeploying

---

## 🚀 QUICK COMMANDS

**Zip project for upload**:
```bash
zip -r appointment-scheduler.zip . -x "node_modules/*" -x "client/node_modules/*" -x "server/node_modules/*" -x ".git/*"
```

**Test locally before deploying**:
```bash
# Terminal 1 - Backend
cd server
npm install
npm start

# Terminal 2 - Frontend
cd client
npm install
npm start
```

---

**Developer**: Naveen Kumar (12303607)  
**Email**: kumarsahnaveen8578@gmail.com  
**Project Code**: OC.41835.2026.57984  
**Problem Statement**: Appointment Scheduling System (Calendly Alternative)

**YOU GOT THIS!** 🚀 Start with MongoDB Atlas NOW!
