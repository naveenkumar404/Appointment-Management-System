# ✅ Deployment Checklist - UPTIQ.AI Submission

**Project**: Appointment Scheduling System  
**Developer**: Naveen Kumar (12303607)  
**Deadline**: March 13, 2026, 11:00 PM  
**Submission URL**: https://withmattr.ai/careers

---

## Pre-Deployment Checklist

### 1. Local Testing ✅
- [ ] Server runs without errors (`cd server && npm start`)
- [ ] Client runs without errors (`cd client && npm start`)
- [ ] Can register new user
- [ ] Can login with user credentials
- [ ] Can create appointments
- [ ] Can view appointments in dashboard
- [ ] Admin login works (admin@admin.com / admin123)
- [ ] Admin can view all users
- [ ] Admin can manage appointments

### 2. Database Setup ✅
- [ ] MongoDB Atlas account created
- [ ] Free cluster created (M0)
- [ ] Database user created with password
- [ ] Network access configured (0.0.0.0/0)
- [ ] Connection string obtained and tested
- [ ] Connection string format: `mongodb+srv://username:password@cluster.mongodb.net/appointments`

### 3. Code Preparation ✅
- [ ] All dependencies listed in package.json files
- [ ] No hardcoded localhost URLs in code
- [ ] Environment variables documented
- [ ] Admin seed script ready (server/seedAdmin.js)
- [ ] .gitignore includes node_modules and .env

---

## Deployment Checklist

### Option A: Mattr Deployment

#### Step 1: Prepare Files
- [ ] Project zipped (excluding node_modules)
- [ ] Or GitHub repository ready

#### Step 2: Mattr Setup
- [ ] Account created on https://build.withmattr.ai
- [ ] New project created
- [ ] Project name: "Appointment-Scheduler-UPTIQ"

#### Step 3: Upload & Configure
- [ ] Code uploaded/connected
- [ ] Environment variables set:
  - [ ] MONGO_URI
  - [ ] JWT_SECRET
  - [ ] PORT=5000
  - [ ] NODE_ENV=production

#### Step 4: Build Configuration
- [ ] Backend build command set
- [ ] Backend start command set
- [ ] Frontend build command set
- [ ] Frontend output directory set

#### Step 5: Deploy
- [ ] Deployment initiated
- [ ] Build logs checked for errors
- [ ] Deployment completed successfully
- [ ] Live URL obtained

---

### Option B: Render + Vercel Deployment

#### Backend (Render)
- [ ] Render account created
- [ ] New Web Service created
- [ ] GitHub connected or code uploaded
- [ ] Build command: `cd server && npm install`
- [ ] Start command: `cd server && npm start`
- [ ] Environment variables set
- [ ] Service deployed
- [ ] Backend URL saved

#### Frontend (Vercel)
- [ ] Vercel account created
- [ ] New project created
- [ ] GitHub repository connected
- [ ] Root directory: `client`
- [ ] Build command: `npm run build`
- [ ] Output directory: `build`
- [ ] Environment variable REACT_APP_API_URL set
- [ ] Project deployed
- [ ] Frontend URL saved

---

## Post-Deployment Checklist

### 1. Seed Admin User
- [ ] Admin seed script executed
- [ ] Admin credentials verified:
  - Email: admin@admin.com
  - Password: admin123

### 2. Functionality Testing
- [ ] Live URL opens successfully
- [ ] Homepage loads correctly
- [ ] Register page works
- [ ] Can create new user account
- [ ] Login works with new account
- [ ] Dashboard displays correctly
- [ ] Can create new appointment
- [ ] Appointments display in dashboard
- [ ] Profile page accessible
- [ ] Can update profile information
- [ ] Booking link works (share feature)
- [ ] Admin login accessible at /admin/login
- [ ] Admin dashboard loads
- [ ] Admin can view all users
- [ ] Admin can view all appointments
- [ ] Admin can block/unblock users
- [ ] Admin can delete users
- [ ] Admin can update appointment status
- [ ] Activity logs display correctly

### 3. Performance & Security
- [ ] Page loads in under 3 seconds
- [ ] No console errors in browser
- [ ] HTTPS enabled (secure connection)
- [ ] API endpoints respond correctly
- [ ] Authentication works (JWT tokens)
- [ ] Protected routes require login
- [ ] Admin routes require admin access

---

## Submission Checklist

### 1. Documentation
- [ ] Live URL copied and saved
- [ ] Demo credentials documented:
  - User: demo@example.com / demo123 (or create one)
  - Admin: admin@admin.com / admin123
- [ ] Screenshots taken (optional but recommended)
- [ ] Project description ready

### 2. Submission Form
- [ ] Go to https://withmattr.ai/careers
- [ ] Fill in personal details
- [ ] Select problem statement: "Appointment Scheduling System"
- [ ] Paste live URL
- [ ] Add demo credentials
- [ ] Add any additional notes
- [ ] Review all information
- [ ] Submit form
- [ ] Confirmation received

### 3. Final Verification
- [ ] Submission confirmation email received
- [ ] Live URL still accessible
- [ ] All features working
- [ ] Submitted before deadline (March 13, 2026, 11 PM)

---

## Environment Variables Reference

### Required for Backend:
```env
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/appointments?retryWrites=true&w=majority
JWT_SECRET=uptiq_secret_key_2026_naveen
PORT=5000
NODE_ENV=production
```

### Required for Frontend (if separate deployment):
```env
REACT_APP_API_URL=https://your-backend-url.com
```

---

## Demo Credentials for Submission

### User Account:
- Email: demo@example.com
- Password: demo123
- (Create this account after deployment)

### Admin Account:
- Email: admin@admin.com
- Password: admin123
- (Created by seedAdmin.js script)

---

## Troubleshooting Checklist

### If deployment fails:
- [ ] Check deployment logs for errors
- [ ] Verify all environment variables are set
- [ ] Ensure MongoDB connection string is correct
- [ ] Check if MongoDB IP whitelist includes 0.0.0.0/0
- [ ] Verify package.json has all dependencies
- [ ] Try redeploying

### If app doesn't load:
- [ ] Wait 2-3 minutes (deployment takes time)
- [ ] Check if backend is running
- [ ] Verify frontend is connected to backend
- [ ] Check browser console for errors
- [ ] Test API endpoints directly

### If database connection fails:
- [ ] Verify MongoDB Atlas is running
- [ ] Check connection string format
- [ ] Ensure password doesn't have special characters (or URL encode them)
- [ ] Verify network access allows all IPs
- [ ] Test connection string locally first

### If admin login doesn't work:
- [ ] Run seed script: `node server/seedAdmin.js`
- [ ] Check MongoDB for admin collection
- [ ] Verify JWT_SECRET is set
- [ ] Check server logs for errors

---

## Time Estimates

- MongoDB Setup: 10 minutes
- Code Preparation: 5 minutes
- Deployment (Mattr): 15 minutes
- Testing: 5 minutes
- Submission: 2 minutes
- **Total: ~37 minutes**

---

## Important URLs

- **MongoDB Atlas**: https://www.mongodb.com/cloud/atlas
- **Mattr Build**: https://build.withmattr.ai
- **Submission**: https://withmattr.ai/careers
- **Render** (backup): https://render.com
- **Vercel** (backup): https://vercel.com

---

## Contact Information

**Developer**: Naveen Kumar  
**Roll Number**: 12303607  
**Email**: kumarsahnaveen8578@gmail.com  
**Institution**: Lovely Professional University  
**Project Code**: OC.41835.2026.57984

---

## Final Notes

1. **Start immediately** - Don't wait until last minute
2. **Test thoroughly** - Ensure everything works before submitting
3. **Save everything** - URLs, credentials, screenshots
4. **Submit early** - Don't risk missing the deadline
5. **Double-check** - Verify submission was received

**Good luck!** 🚀

---

**Last Updated**: March 13, 2026  
**Status**: Ready for Deployment ✅
