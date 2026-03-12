# 📅 Appointment Scheduling Platform

A comprehensive, enterprise-grade appointment management solution inspired by Calendly, engineered with React, Node.js, Express, and MongoDB. This system provides seamless scheduling capabilities for businesses and professionals.

**Developed by**: Naveen Kumar  (12303607)
**Institution**: Lovely Professional University  
**Project Code**: OC.41835.2026.57984

## 🌟 Live Demo

**Live App**: [Add your deployed URL here after deployment]

**Demo Credentials:**
- **User Account**: demo@example.com / demo123 (create after deployment)
- **Admin Panel**: admin@admin.com / admin123 (created by seedAdmin.js)

## 📸 Screenshots

[Add screenshots of your application here]

## ✨ Features

### User Features
- 🔐 **Secure Authentication**: Register and login with encrypted passwords
- 📅 **Appointment Management**: Create, view, update, and delete appointment slots
- 🎯 **Multiple Appointment Types**: Consultation, Demo, Support, Meeting, Interview, Training
- 📊 **Dashboard**: Professional dashboard with statistics and appointment overview
- 🔗 **Shareable Booking Link**: Unique booking URL for clients
- 📝 **Notes System**: Add notes to appointments for better organization
- 👤 **Profile Management**: Update personal information and preferences
- 📱 **Responsive Design**: Works seamlessly on desktop, tablet, and mobile

### Client Booking Features
- 🌐 **Public Booking Page**: Clients can book appointments without registration
- 📧 **Email Capture**: Collect client information during booking
- ⏰ **Real-time Availability**: See available time slots instantly
- ✅ **Instant Confirmation**: Immediate booking confirmation

### Admin Panel Features
- 🎛️ **Complete Dashboard**: Overview of all users and appointments
- 👥 **User Management**: View, block/unblock, and delete users
- 📅 **Appointment Control**: Manage all appointments across the system
- 🔍 **User Details View**: See individual user profiles with their appointments
- 📊 **Statistics**: Real-time stats on users and appointments
- 📋 **Activity Logs**: Complete audit trail of all admin actions
- 🗑️ **Bulk Operations**: Delete users with all their appointments
- ⚡ **Status Management**: Update appointment status (pending/confirmed/cancelled)

## 🛠️ Tech Stack

### Frontend
- **React** 18.2.0 - UI library
- **React Router** 6.8.0 - Navigation
- **Axios** 1.3.4 - HTTP client
- **CSS3** - Styling with modern gradients and animations

### Backend
- **Node.js** - Runtime environment
- **Express** 4.18.2 - Web framework
- **MongoDB** - Database
- **Mongoose** 7.0.3 - ODM
- **JWT** - Authentication
- **bcryptjs** - Password hashing

### Database Collections
- **users** - User accounts with profile information
- **appointments** - All appointment data
- **admins** - Admin user accounts
- **adminactions** - Complete audit trail

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or Atlas)
- npm or yarn

### Installation

1. **Clone the repository**
```bash
git clone <your-repo-url>
cd appointment-scheduler
```

2. **Install server dependencies**
```bash
cd server
npm install
```

3. **Install client dependencies**
```bash
cd client
npm install
```

4. **Set up environment variables**

Create `server/.env`:
```env
MONGO_URI=mongodb://localhost:27017/appointments
JWT_SECRET=your_secret_key_here
PORT=5000
```

5. **Create admin user**
```bash
cd server
node seedAdmin.js
```

6. **Start MongoDB**
```bash
brew services start mongodb-community
```

7. **Start the server**
```bash
cd server
npm start
```

8. **Start the client**
```bash
cd client
npm start
```

9. **Access the application**
- User App: http://localhost:3000
- Admin Panel: http://localhost:3000/admin/login

## 📁 Project Structure

```
appointment-scheduler/
├── client/                 # React frontend
│   ├── public/
│   └── src/
│       ├── pages/         # Page components
│       │   ├── Login.js
│       │   ├── Register.js
│       │   ├── Dashboard.js
│       │   ├── Profile.js
│       │   ├── Booking.js
│       │   ├── AdminLogin.js
│       │   └── AdminDashboard.js
│       ├── App.js
│       ├── index.js
│       └── styles.css
├── server/                # Node.js backend
│   ├── models/           # Mongoose models
│   │   ├── User.js
│   │   ├── Appointment.js
│   │   ├── Admin.js
│   │   └── AdminAction.js
│   ├── routes/           # API routes
│   │   ├── auth.js
│   │   ├── appointments.js
│   │   └── admin.js
│   ├── index.js
│   ├── seedAdmin.js
│   └── .env
└── README.md
```

## 🔑 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login
- `GET /api/auth/profile` - Get user profile
- `PUT /api/auth/profile` - Update user profile

### Appointments
- `POST /api/appointments/create` - Create appointment slot
- `GET /api/appointments/my` - Get user's appointments
- `POST /api/appointments/book/:userId` - Book appointment
- `PATCH /api/appointments/update/:id` - Update appointment
- `DELETE /api/appointments/delete/:id` - Delete appointment

### Admin
- `POST /api/admin/login` - Admin login
- `GET /api/admin/stats` - Dashboard statistics
- `GET /api/admin/users` - Get all users
- `GET /api/admin/users/:id` - Get user details
- `GET /api/admin/appointments` - Get all appointments
- `PATCH /api/admin/users/:id/block` - Block/unblock user
- `DELETE /api/admin/users/:id` - Delete user
- `PATCH /api/admin/appointments/:id/status` - Update status
- `DELETE /api/admin/appointments/:id` - Delete appointment
- `GET /api/admin/activity-logs` - Get activity logs

## 🎨 Design Features

- **Modern UI**: Clean, professional interface with gradient backgrounds
- **Smooth Animations**: Transitions and hover effects
- **Color-Coded Status**: Visual indicators for appointment status
- **Responsive Tables**: Mobile-friendly data display
- **Modal Dialogs**: Elegant popups for forms and details
- **Loading States**: Spinners and skeleton screens
- **Empty States**: Helpful messages when no data exists

## 🔒 Security Features

- **Password Hashing**: bcrypt with salt rounds
- **JWT Authentication**: Secure token-based auth
- **Role-Based Access**: Admin-only routes protected
- **Input Validation**: Server-side validation
- **CORS Protection**: Configured for security
- **Activity Logging**: Complete audit trail

## 📊 Database Schema

### User
```javascript
{
  name: String,
  email: String (unique, lowercase),
  password: String (hashed),
  phone: String,
  bio: String,
  isBlocked: Boolean,
  isApproved: Boolean,
  createdAt: Date,
  updatedAt: Date
}
```

### Appointment
```javascript
{
  user: ObjectId (ref: User),
  clientName: String,
  clientEmail: String,
  type: String,
  status: String (pending/confirmed/cancelled),
  notes: String,
  date: Date,
  createdAt: Date,
  updatedAt: Date
}
```

### Admin
```javascript
{
  name: String,
  email: String (unique),
  password: String (hashed),
  role: String,
  createdAt: Date,
  updatedAt: Date
}
```

### AdminAction
```javascript
{
  admin: ObjectId (ref: Admin),
  action: String,
  targetType: String,
  targetId: ObjectId,
  targetName: String,
  details: String,
  timestamp: Date
}
```

## 🧪 Testing

Test the application with these scenarios:

1. **User Registration**: Create a new account
2. **User Login**: Login with credentials
3. **Create Appointment**: Add new appointment slot
4. **Book Appointment**: Use booking link to book
5. **Update Status**: Confirm or cancel appointments
6. **Admin Login**: Access admin panel
7. **User Management**: Block/unblock users
8. **View Logs**: Check activity logs

## 📝 Future Enhancements

- [ ] Email notifications
- [ ] Calendar integration (Google Calendar, Outlook)
- [ ] Payment integration
- [ ] Video call integration (Zoom, Google Meet)
- [ ] Recurring appointments
- [ ] Time zone support
- [ ] SMS notifications
- [ ] Analytics dashboard
- [ ] Export data to CSV
- [ ] Multi-language support

## 👨‍💻 Developer

**Naveen Kumar**
- Email: kumarsahnaveen8578@gmail.com
- University: Lovely Professional University

## 📄 License

This project was created as part of the UPTIQ.AI recruitment process.

## 🙏 Acknowledgments

- Built for UPTIQ.AI OC.41835.2026.57984
- Problem Statement: Appointment Scheduling System (Calendly Alternative)
- Submission Deadline: 13 March 2026, 11 PM

## 📞 Support

For any queries or issues:
- Email: kumarsahnaveen8578@gmail.com
- Create an issue in the repository

---

**Note**: This is a demonstration project showcasing full-stack development skills including React, Node.js, Express, MongoDB, authentication, authorization, and admin panel implementation.
