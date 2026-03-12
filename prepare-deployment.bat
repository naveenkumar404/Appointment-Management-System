@echo off
REM Deployment Preparation Script for UPTIQ.AI Submission (Windows)
REM This script prepares your project for deployment to Mattr

echo.
echo 🚀 Preparing Appointment Scheduler for Deployment...
echo.

REM Step 1: Clean up
echo Step 1: Cleaning up...
if exist client\node_modules rmdir /s /q client\node_modules
if exist server\node_modules rmdir /s /q server\node_modules
if exist node_modules rmdir /s /q node_modules
if exist appointment-scheduler.zip del appointment-scheduler.zip
echo ✓ Cleanup complete
echo.

REM Step 2: Create deployment zip
echo Step 2: Creating deployment package...
echo Please use a zip tool to create appointment-scheduler.zip
echo Exclude: node_modules, .git, .DS_Store, .env.local, *.log
echo.

REM Step 3: Display next steps
echo 📋 Next Steps:
echo.
echo 1. Set up MongoDB Atlas:
echo    → Go to: https://www.mongodb.com/cloud/atlas
echo    → Create free cluster
echo    → Get connection string
echo.
echo 2. Deploy on Mattr:
echo    → Go to: https://build.withmattr.ai
echo    → Create new project
echo    → Upload: appointment-scheduler.zip
echo.
echo 3. Set Environment Variables:
echo    MONGO_URI=mongodb+srv://user:pass@cluster.mongodb.net/appointments
echo    JWT_SECRET=uptiq_secret_key_2026_naveen
echo    PORT=5000
echo    NODE_ENV=production
echo.
echo 4. Deploy and test your app
echo.
echo 5. Submit at: https://withmattr.ai/careers
echo.
echo ✓ Ready for deployment!
echo.
echo ⏰ Deadline: March 13, 2026, 11:00 PM
echo.
pause
