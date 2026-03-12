# 🔧 Troubleshooting Guide

## MongoDB Issues

### "Can't connect to database"
1. Go to MongoDB Atlas → Network Access
2. Click "Add IP Address"
3. Select "Allow Access from Anywhere" (0.0.0.0/0)
4. Click Confirm
5. Wait 2 minutes and try again

### "Authentication failed"
- Check your connection string has correct password
- Ensure no special characters in password (or URL encode them)
- Verify database user exists in Database Access

## Deployment Issues

### "Build failed on Mattr"
1. Check deployment logs for specific error
2. Verify all dependencies in package.json
3. Ensure environment variables are set correctly
4. Try deploying again

### "Application not starting"
- Verify MONGO_URI is set correctly
- Check JWT_SECRET is set
- Ensure PORT is set to 5000
- Review server logs for errors

## Application Issues

### "Admin login not working"
Run seed script to create admin:
```bash
cd server
node seedAdmin.js
```

### "CORS errors in browser"
Update server/index.js CORS configuration to include your frontend URL

### "API calls failing"
- Check backend is running
- Verify API URL is correct
- Check browser console for errors
- Test API endpoints directly

## Quick Fixes

**Clear and redeploy**: Delete deployment and start fresh
**Check logs**: Always read deployment/server logs first
**Test locally**: Ensure it works locally before deploying
**Environment variables**: Double-check all are set correctly

## Still Stuck?

1. Read DEPLOY_NOW.md carefully
2. Try alternative deployment (Render + Vercel)
3. Check if MongoDB Atlas is accessible
4. Verify all URLs and credentials

**Time is critical - if stuck >15 min, try alternative deployment method!**
