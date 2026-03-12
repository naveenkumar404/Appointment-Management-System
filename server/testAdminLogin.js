require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const Admin = require('./models/Admin');

async function testAdminLogin() {
  try {
    await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true
    });

    console.log('✅ Connected to MongoDB');

    const email = 'admin@admin.com';
    const password = 'admin123';

    // Find admin
    const admin = await Admin.findOne({ email: email.toLowerCase() });
    
    if (!admin) {
      console.log('❌ Admin not found');
      process.exit(1);
    }

    console.log('✅ Admin found:', admin.email);

    // Test password
    const isMatch = await bcrypt.compare(password, admin.password);
    
    if (isMatch) {
      console.log('✅ Password is correct!');
      console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
      console.log('Admin Details:');
      console.log('  Name:', admin.name);
      console.log('  Email:', admin.email);
      console.log('  Role:', admin.role);
      console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
      console.log('\n✅ Admin login should work!');
      console.log('\nPlease restart your server:');
      console.log('  1. Stop the server (Ctrl+C)');
      console.log('  2. Run: npm start');
      console.log('  3. Try logging in again');
    } else {
      console.log('❌ Password is incorrect');
    }

    process.exit(0);
  } catch (err) {
    console.error('❌ Error:', err);
    process.exit(1);
  }
}

testAdminLogin();
