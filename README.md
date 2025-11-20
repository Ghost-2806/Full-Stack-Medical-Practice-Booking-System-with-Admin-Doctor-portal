# Phele Clinic - Appointment Booking System

A comprehensive full-stack healthcare appointment booking platform with separate interfaces for patients, doctors, and administrators.

## 🏥 System Overview

Phele Clinic is a complete medical appointment management system that enables patients to book appointments with doctors, doctors to manage their schedules and patient appointments, and administrators to oversee the entire system.

## 🚀 Features

### Patient Portal (Frontend)
- Browse and search for doctors by specialty
- View doctor profiles with availability
- Book, reschedule, and cancel appointments
- User authentication with email verification
- Profile management
- Appointment history tracking
- Google Maps integration for clinic locations

### Doctor Portal (Admin Panel)
- Personal dashboard with appointment overview
- View and manage patient appointments
- Mark appointments as complete
- Update profile and availability
- Earnings and statistics tracking

### Admin Portal (Admin Panel)
- Complete system dashboard
- Add and manage doctors
- View all appointments across the system
- Monitor system statistics and analytics
- Doctor availability management
- Revenue tracking

## 🛠️ Tech Stack

### Frontend
- **React.js** - UI framework
- **Vite** - Build tool
- **React Router** - Navigation
- **Axios** - HTTP client
- **Tailwind CSS** - Styling
- **React Toastify** - Notifications
- **Google Maps API** - Location services

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **JWT** - Authentication
- **Cloudinary** - Image storage
- **Nodemailer** - Email service
- **Bcrypt** - Password hashing

### Admin Panel
- **React.js** with Vite
- Separate authentication for admin and doctor roles
- Shared component architecture

### Testing
- **Vitest** - Unit testing
- **React Testing Library** - Component testing
- **Playwright** - E2E testing

## 📦 Project Structure

```
phele-clinic2/
├── frontend/          # Patient-facing application
├── admin/            # Admin & Doctor portal
├── backend/          # API server
├── e2e/             # End-to-end tests
└── slides/          # Project presentation
```

## 🔧 Installation & Setup

### Prerequisites
- Node.js (v16+)
- MongoDB
- Cloudinary account
- Email service (Gmail SMTP)

### Environment Variables

#### Backend (.env)
```
MONGODB_URI=your_mongodb_connection_string
CLOUDINARY_NAME=your_cloudinary_name
CLOUDINARY_API_KEY=your_cloudinary_key
CLOUDINARY_SECRET_KEY=your_cloudinary_secret
ADMIN_EMAIL=admin@phele.com
ADMIN_PASSWORD=your_admin_password
JWT_SECRET=your_jwt_secret
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_email_app_password
FRONTEND_URL=http://localhost:5176
```

#### Frontend (.env)
```
VITE_BACKEND_URL=http://localhost:4000
```

#### Admin (.env)
```
VITE_BACKEND_URL=http://localhost:4000
```

### Local Development

1. **Clone the repository**
```bash
git clone https://github.com/marcoasensio11/phele-clinic2.git
cd phele-clinic2
```

2. **Backend Setup**
```bash
cd backend
npm install
npm start
```

3. **Frontend Setup**
```bash
cd frontend
npm install
npm run dev
```

4. **Admin Panel Setup**
```bash
cd admin
npm install
npm run dev
```

## 🧪 Testing

### Unit & Integration Tests
```bash
# Frontend tests
cd frontend
npm test

# Backend tests
cd backend
npm test
```

### E2E Tests
```bash
cd e2e
npm test
```

## 🌐 Deployment

The application is deployed on Render:
- Backend: Node.js web service
- Frontend: Static site
- Admin: Static site

### Deployment Configuration
- **Build Command**: `npm install && npm run build`
- **Publish Directory**: `dist` (for frontend/admin)
- **Start Command**: `npm start` (for backend)

## 🔐 Authentication

- **Patients**: JWT-based authentication with email verification
- **Doctors**: Separate JWT authentication through admin portal
- **Admins**: Role-based authentication with secure credentials

## 💳 Payment Integration

Currency: South African Rand (R)

## 📧 Email Notifications

- Account verification emails
- Appointment confirmation
- Appointment reminders
- Cancellation notifications

## 🗺️ Key Technologies

- **Database**: MongoDB with Mongoose ODM
- **File Upload**: Multer + Cloudinary
- **Security**: Bcrypt, JWT, CORS
- **API**: RESTful architecture
- **State Management**: React Context API

## 👥 User Roles

1. **Patient**: Book and manage appointments
2. **Doctor**: Manage schedule and patient appointments
3. **Admin**: Full system control and oversight

## 📱 Responsive Design

Fully responsive design optimized for:
- Desktop
- Tablet
- Mobile devices

## 🔄 API Endpoints

### User Routes
- POST `/api/user/register` - User registration
- POST `/api/user/login` - User login
- GET `/api/user/get-profile` - Get user profile
- POST `/api/user/update-profile` - Update profile
- POST `/api/user/book-appointment` - Book appointment
- GET `/api/user/appointments` - Get user appointments
- POST `/api/user/cancel-appointment` - Cancel appointment

### Doctor Routes
- GET `/api/doctor/list` - Get all doctors
- POST `/api/doctor/login` - Doctor login
- GET `/api/doctor/appointments` - Get doctor appointments
- POST `/api/doctor/complete-appointment` - Mark complete
- GET `/api/doctor/dashboard` - Get dashboard data
- GET `/api/doctor/profile` - Get doctor profile

### Admin Routes
- POST `/api/admin/add-doctor` - Add new doctor
- POST `/api/admin/login` - Admin login
- GET `/api/admin/all-doctors` - Get all doctors
- POST `/api/admin/change-availability` - Update doctor availability
- GET `/api/admin/appointments` - Get all appointments
- GET `/api/admin/dashboard` - Get admin dashboard

## 📄 License

This project is private and proprietary.

## 👨‍💻 Developer

Developed by Marco Asensio

## 🐛 Known Issues

Please report issues through the GitHub repository.

## 🚧 Future Enhancements

- Payment gateway integration
- SMS notifications
- Prescription management
- Medical records system
- Video consultation feature
- Multi-language support

---

© 2025 Phele Clinic. All rights reserved.
