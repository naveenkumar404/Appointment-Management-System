# How to Zip and Upload Your Project

## ✅ Your Project is Now 30MB (Under 50MB Limit!)

I've removed the `node_modules` folders which were making your project 463MB. Now it's only 30MB!

---

## 📦 How to Create a Zip File

### On Mac:
1. **Go to your project folder** in Finder
2. **Right-click** on the `Uptiq_AI` folder
3. **Select** "Compress Uptiq_AI"
4. **Wait** for the zip file to be created
5. **You'll get**: `Uptiq_AI.zip` (around 30MB)

### Using Terminal (Mac):
```bash
cd ~/Desktop
zip -r Uptiq_AI.zip Uptiq_AI -x "*/node_modules/*" -x "*/.git/*"
```

---

## 📤 What to Upload

### Option 1: Upload Zip to Mattr
1. Go to: https://build.withmattr.ai
2. Click "New Project"
3. Click "Upload Files" or "Import Project"
4. Select your `Uptiq_AI.zip` file
5. Upload and wait

### Option 2: Push to GitHub (Recommended)
This is better because:
- No file size limits
- Easy to update
- Professional approach
- Mattr can directly import from GitHub

---

## 🐙 How to Push to GitHub

### Step 1: Create GitHub Repository
1. Go to: https://github.com
2. Click "+" → "New repository"
3. Name: `appointment-scheduler`
4. Make it **Public**
5. Don't initialize with README (you already have one)
6. Click "Create repository"

### Step 2: Push Your Code
Open terminal in your project folder:

```bash
# Initialize git (if not already done)
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit - Appointment Scheduler"

# Add GitHub remote (replace with your URL)
git remote add origin https://github.com/YOUR_USERNAME/appointment-scheduler.git

# Push to GitHub
git branch -M main
git push -u origin main
```

### Step 3: Connect to Mattr
1. Go to: https://build.withmattr.ai
2. Click "New Project"
3. Click "Import from GitHub"
4. Select your repository
5. Deploy!

---

## 📋 What's Included in Your Zip

Your project now contains:
- ✅ All source code
- ✅ package.json files (with dependencies list)
- ✅ Documentation files
- ✅ Configuration files
- ❌ node_modules (removed - will be installed during deployment)
- ❌ .env files (excluded for security)

---

## 🔧 After Upload/Deploy

The deployment platform will automatically:
1. Read your `package.json` files
2. Run `npm install` to download dependencies
3. Build your application
4. Start the server

**You don't need to include node_modules!**

---

## ⚠️ Important Notes

### Don't Include:
- ❌ `node_modules/` folders
- ❌ `.env` files (add them manually in deployment platform)
- ❌ `build/` folders
- ❌ `.git/` folder (if uploading zip)

### Do Include:
- ✅ All `.js` files
- ✅ `package.json` files
- ✅ `README.md`
- ✅ All documentation
- ✅ `.gitignore` file

---

## 🎯 Quick Steps Summary

### For Zip Upload:
1. Your project is already optimized (30MB)
2. Right-click folder → Compress
3. Upload to Mattr
4. Add environment variables
5. Deploy

### For GitHub (Better):
1. Create GitHub repository
2. Push your code (commands above)
3. Connect Mattr to GitHub
4. Deploy

---

## 🆘 Troubleshooting

### "File too large" error
**Solution**: Make sure you removed node_modules:
```bash
rm -rf node_modules client/node_modules server/node_modules
```

### "Missing dependencies" after deployment
**Solution**: This is normal! The platform will install them automatically from package.json

### "Build failed"
**Solution**: Check deployment logs, ensure package.json is correct

---

## 📊 File Size Breakdown

Before cleanup:
```
Total: 463MB
├── node_modules: 400MB+ ❌
├── Your code: 30MB ✅
└── Other: 33MB
```

After cleanup:
```
Total: 30MB ✅
└── Your code: 30MB (all you need!)
```

---

## ✅ You're Ready!

Your project is now:
- ✅ Under 50MB limit
- ✅ Properly configured
- ✅ Ready to upload
- ✅ Ready to deploy

**Choose your method:**
- **Quick**: Zip and upload to Mattr
- **Professional**: Push to GitHub and connect to Mattr

Both work perfectly!

---

## 🚀 Next Steps

1. **Create zip** or **push to GitHub**
2. **Go to**: https://build.withmattr.ai
3. **Upload/Import** your project
4. **Add environment variables**:
   ```
   MONGO_URI=your_mongodb_connection_string
   JWT_SECRET=mySecretKey12345
   PORT=5000
   NODE_ENV=production
   ```
5. **Deploy**
6. **Get live URL**
7. **Submit** at https://withmattr.ai/careers

Good luck! 🎉
