# Admin Panel Guide

## Overview
The Admin Panel provides comprehensive management capabilities for users, appointments, and system monitoring.

## Admin Credentials
```
Email: admin@admin.com
Password: admin123
```
⚠️ **Important:** Change the password after first login!

## Features

### 1. Dashboard Overview
- **User Statistics**: Total users, active users, blocked users
- **Appointment Statistics**: Total, pending, confirmed, and cancelled appointments
- **Recent Activity**: Last 10 admin actions with timestamps

### 2. User Management
- **View All Users**: Complete list with details
- **User Details**: View individual user profile and their appointments
- **Block/Unblock Users**: Prevent or allow user access
- **Delete Users**: Remove users and all their appointments
- **User Information Displayed**:
  - Name, Email, Phone
  - Account status (Active/Blocked)
  - Join date
  - All user appointments

### 3. Appointment Management
- **View All Appointments**: Complete appointment list
- **Update Status**: Change appointment status (pending/confirmed/cancelled)
- **Delete Appointments**: Remove individual appointments
- **Appointment Details**:
  - User information
  - Client details
  - Appointment type
  - Date and time
  - Current status

### 4. Activity Logs
- **Complete Audit Trail**: All admin actions are logged
- **Logged Information**:
  - Admin who performed the action
  - Action type (approve, delete, update, block, unblock)
  - Target (user or appointment)
  - Timestamp
  - Additional details

## Database Collections

### 1. Admins Collection
```javascript
{
  name: String,
  email: String (unique, lowercase),
  password: String (hashed),
  role: String (default: 'admin'),
  createdAt: Date,
  updatedAt: Date
}
```

### 2. Users Collection (Enhanced)
```javascript
{
  name: String,
  email: String (unique, lowercase),
  password: String (hashed),
  phone: String,
  bio: String,
  isBlocked: Boolean (default: false),
  isApproved: Boolean (default: true),
  createdAt: Date,
  updatedAt: Date
}
```

### 3. Appointments Collection
```javascript
{
  user: ObjectId (ref: User),
  clientName: String,
  clientEmail: String,
  type: String (Consultation, Demo, Support, etc.),
  status: String (pending, confirmed, cancelled),
  notes: String,
  date: Date,
  createdAt: Date,
  updatedAt: Date
}
```

### 4. AdminActions Collection (New)
```javascript
{
  admin: ObjectId (ref: Admin),
  action: String (approve, delete, update, create, block, unblock),
  targetType: String (user, appointment),
  targetId: ObjectId,
  targetName: String,
  details: String,
  timestamp: Date
}
```

## API Endpoints

### Admin Authentication
- `POST /api/admin/login` - Admin login

### Admin Dashboard
- `GET /api/admin/stats` - Get dashboard statistics
- `GET /api/admin/users` - Get all users
- `GET /api/admin/users/:id` - Get user details with appointments
- `GET /api/admin/appointments` - Get all appointments
- `GET /api/admin/activity-logs` - Get admin activity logs

### User Management
- `PATCH /api/admin/users/:id/block` - Block/unblock user
- `DELETE /api/admin/users/:id` - Delete user and their appointments

### Appointment Management
- `PATCH /api/admin/appointments/:id/status` - Update appointment status
- `DELETE /api/admin/appointments/:id` - Delete appointment

## Access Control
- All admin routes require authentication via JWT token
- Token must include `role: 'admin'`
- Unauthorized access returns 403 Forbidden

## Security Features
1. **Password Hashing**: All passwords stored with bcrypt
2. **JWT Authentication**: Secure token-based authentication
3. **Role-Based Access**: Admin-only routes protected
4. **Activity Logging**: All admin actions tracked
5. **Audit Trail**: Complete history of changes

## How to Access

1. **Navigate to Admin Login**:
   ```
   http://localhost:3000/admin/login
   ```

2. **Login with Credentials**:
   - Email: admin@admin.com
   - Password: admin123

3. **Dashboard Access**:
   - After login, you'll be redirected to `/admin/dashboard`

## Creating Additional Admins

To create more admin users, you can:

1. **Use MongoDB directly**:
   ```javascript
   const bcrypt = require('bcryptjs');
   const hashedPassword = await bcrypt.hash('newpassword', 10);
   
   db.admins.insertOne({
     name: 'New Admin',
     email: 'newadmin@example.com',
     password: hashedPassword,
     role: 'admin',
     createdAt: new Date(),
     updatedAt: new Date()
   });
   ```

2. **Modify seedAdmin.js** and run it again with different credentials

## Best Practices

1. **Change Default Password**: Immediately change admin@admin.com password
2. **Regular Monitoring**: Check activity logs regularly
3. **User Management**: Review blocked users periodically
4. **Data Backup**: Regular MongoDB backups recommended
5. **Secure Access**: Use strong passwords for admin accounts

## Troubleshooting

### Cannot Login
- Verify admin user exists in database
- Check MongoDB connection
- Verify credentials are correct

### Missing Data
- Ensure MongoDB is running
- Check server logs for errors
- Verify API endpoints are accessible

### Activity Logs Not Showing
- Check AdminAction collection in MongoDB
- Verify admin actions are being logged
- Check server console for errors

## Future Enhancements

Potential features to add:
- Admin user management (create/edit/delete admins)
- Email notifications for admin actions
- Export data to CSV/Excel
- Advanced filtering and search
- User analytics and reports
- Bulk operations
- Admin role permissions (super admin, moderator, etc.)
