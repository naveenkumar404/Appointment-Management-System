#!/bin/bash

# Deployment Preparation Script for UPTIQ.AI Submission
# This script prepares your project for deployment to Mattr

echo "🚀 Preparing Appointment Scheduler for Deployment..."
echo ""

# Colors for output
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Step 1: Clean up
echo -e "${BLUE}Step 1: Cleaning up...${NC}"
rm -rf client/node_modules
rm -rf server/node_modules
rm -rf node_modules
rm -f appointment-scheduler.zip
echo -e "${GREEN}✓ Cleanup complete${NC}"
echo ""

# Step 2: Create deployment zip
echo -e "${BLUE}Step 2: Creating deployment package...${NC}"
zip -r appointment-scheduler.zip . \
  -x "*.git*" \
  -x "*node_modules*" \
  -x "*.DS_Store" \
  -x "*.env.local" \
  -x "*.log"

if [ -f "appointment-scheduler.zip" ]; then
  echo -e "${GREEN}✓ Deployment package created: appointment-scheduler.zip${NC}"
  echo -e "${GREEN}  Size: $(du -h appointment-scheduler.zip | cut -f1)${NC}"
else
  echo -e "${YELLOW}✗ Failed to create zip file${NC}"
  exit 1
fi
echo ""

# Step 3: Display next steps
echo -e "${BLUE}📋 Next Steps:${NC}"
echo ""
echo "1. Set up MongoDB Atlas:"
echo "   → Go to: https://www.mongodb.com/cloud/atlas"
echo "   → Create free cluster"
echo "   → Get connection string"
echo ""
echo "2. Deploy on Mattr:"
echo "   → Go to: https://build.withmattr.ai"
echo "   → Create new project"
echo "   → Upload: appointment-scheduler.zip"
echo ""
echo "3. Set Environment Variables:"
echo "   MONGO_URI=mongodb+srv://user:pass@cluster.mongodb.net/appointments"
echo "   JWT_SECRET=uptiq_secret_key_2026_naveen"
echo "   PORT=5000"
echo "   NODE_ENV=production"
echo ""
echo "4. Deploy and test your app"
echo ""
echo "5. Submit at: https://withmattr.ai/careers"
echo ""
echo -e "${GREEN}✓ Ready for deployment!${NC}"
echo ""
echo -e "${YELLOW}⏰ Deadline: March 13, 2026, 11:00 PM${NC}"
echo ""
