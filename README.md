# Healthcare Appointment System

A full-stack web application for managing healthcare appointments with real-time chat functionality. This system allows patients to book appointments with doctors, manage their appointments, and communicate with healthcare providers through an integrated chat feature.

## 🚀 Features

### Patient Features
- User registration and authentication
- Browse and search available doctors
- Book appointments with preferred doctors
- View and manage personal appointments
- Real-time chat with doctors
- View appointment history

### Doctor Features
- Doctor profile management (specialization, experience, fees, timings)
- View and manage appointments
- Update appointment status (scheduled, confirmed, cancelled, completed)
- Real-time chat with patients
- View patient appointment requests


### General Features
- JWT-based authentication
- Role-based access control (Patient, Doctor, Admin)
- Real-time messaging using Socket.io
- Responsive UI design
- Secure password hashing with bcrypt

## 🛠️ Tech Stack

### Frontend
- **React 19.2.0** - UI library
- **React Router DOM 7.10.1** - Routing
- **Vite 7.2.4** - Build tool and dev server
- **Axios 1.13.2** - HTTP client
- **Socket.io Client 4.8.1** - Real-time communication
- **React Icons 5.5.0** - Icon library

### Backend
- **Node.js** - Runtime environment
- **Express 5.2.1** - Web framework
- **MongoDB** - Database
- **Mongoose 9.0.1** - ODM
- **Socket.io 4.8.1** - Real-time communication
- **JWT (jsonwebtoken 9.0.3)** - Authentication
- **bcryptjs 3.0.3** - Password hashing
- **Joi 18.0.2** - Input validation
- **CORS 2.8.5** - Cross-origin resource sharing

## 📁 Project Structure

```
healthcare-appointment-system/
├── client/                 # React frontend application
│   ├── public/            # Static assets
│   ├── src/
│   │   ├── components/    # Reusable components
│   │   │   ├── Navbar.jsx
│   │   │   └── ProtectedRoute.jsx
│   │   ├── context/       # React context providers
│   │   │   └── AuthContext.jsx
│   │   ├── pages/         # Page components
│   │   │   ├── LandingPage.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   ├── PatientDashboard.jsx
│   │   │   ├── DoctorDashboard.jsx
│   │   │   ├── DoctorProfile.jsx
│   │   │   ├── BookAppointment.jsx
│   │   │   ├── MyAppointments.jsx
│   │   │   ├── ChatRoom.jsx
│   │   │   ├── AdminDashboard.jsx
│   │   │   └── UserManagement.jsx
│   │   ├── styles/        # CSS stylesheets
│   │   ├── App.jsx        # Main app component
│   │   └── main.jsx       # Entry point
│   ├── package.json
│   └── vite.config.js
│
└── server/                # Node.js backend application
    ├── config/
    │   └── db.js          # Database connection
    ├── controllers/       # Route controllers
    │   ├── authController.js
    │   ├── userController.js
    │   ├── appointmentController.js
    │   └── chatController.js
    ├── middleware/
    │   └── authMiddleware.js  # Authentication & authorization
    ├── models/            # Mongoose models
    │   ├── userModel.js
    │   ├── appointmentModel.js
    │   └── chatModel.js
    ├── routes/            # API routes
    │   ├── authRoutes.js
    │   ├── userRoutes.js
    │   ├── appointmentRoutes.js
    │   └── chatRoutes.js
    ├── index.js           # Server entry point
    └── package.json
```

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js** (v14 or higher)
- **npm** or **yarn**
- **MongoDB** (local installation or MongoDB Atlas account)

## 🔧 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd healthcare-appointment-system
   ```

2. **Install server dependencies**
   ```bash
   cd server
   npm install
   ```

3. **Install client dependencies**
   ```bash
   cd ../client
   npm install
   ```

## ⚙️ Environment Variables

Create a `.env` file in the `server` directory with the following variables:

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/healthcare-appointment-system
# Or use MongoDB Atlas:
# MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/healthcare-appointment-system
JWT_SECRET=your_jwt_secret_key_here
```

**Note:** Replace `your_jwt_secret_key_here` with a strong, random secret key for JWT token signing.

## 🚀 Running the Application

### Development Mode

1. **Start the MongoDB server** (if using local MongoDB)
   ```bash
   mongod
   ```

2. **Start the backend server**
   ```bash
   cd server
   npm run dev
   ```
   The server will run on `http://localhost:5000`

3. **Start the frontend development server** (in a new terminal)
   ```bash
   cd client
   npm run dev
   ```
   The client will run on `http://localhost:5173`

### Production Build

1. **Build the frontend**
   ```bash
   cd client
   npm run build
   ```

2. **Start the backend server**
   ```bash
   cd server
   node index.js
   ```

## 📡 API Endpoints

### Authentication Routes (`/api/auth`)
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get current user profile (Protected)

### User Routes (`/api/users`)
- `GET /api/users/doctors` - Get all doctors (Protected)
- `PUT /api/users/profile` - Update user profile (Protected)
- `GET /api/users` - Get all users (Admin only)
- `PUT /api/users/:id/status` - Update user status (Admin only)

### Appointment Routes (`/api/appointments`)
- `POST /api/appointments` - Book a new appointment (Protected)
- `GET /api/appointments` - Get appointments (Protected)
- `GET /api/appointments/:id` - Get appointment by ID (Protected)
- `PUT /api/appointments/:id/status` - Update appointment status (Protected)

### Chat Routes (`/api/chat`)
- `GET /api/chat/:appointmentId` - Get chat history for an appointment (Protected)

## 👥 User Roles

The system supports three user roles:

1. **Patient** - Can book appointments, view their appointments, and chat with doctors
2. **Doctor** - Can manage their profile, view appointments, update appointment status, and chat with patients
3. **Admin** - Can manage all users, view all appointments, and control system settings

## 🔐 Authentication

The application uses JWT (JSON Web Tokens) for authentication. Tokens are sent in the Authorization header:
```
Authorization: Bearer <token>
```

## 💬 Real-time Chat

The application uses Socket.io for real-time messaging between patients and doctors. Chat messages are associated with specific appointments and are stored in the database.

## 🎨 Styling

The frontend uses custom CSS modules organized by feature:
- `auth.css` - Authentication pages
- `navbar.css` - Navigation bar
- `appointments.css` - Appointment pages
- `chat.css` - Chat interface
- `profile.css` - Profile pages
- `LandingPage.css` - Landing page

## 📝 Database Models

### User Model
- name, email, password
- role (patient/doctor/admin)
- specialization, experience, feesPerConsultation (doctor-specific)
- timings (doctor-specific)
- status (active/pending/blocked)
- profilePic

### Appointment Model
- patientId, doctorId
- date, time
- status (scheduled/confirmed/cancelled/completed)

### Chat Model
- appointmentId, senderId
- message
- timestamps

## 🛣️ Frontend Routes

- `/` - Landing page
- `/login` - Login page
- `/register` - Registration page
- `/patient-dashboard` - Patient dashboard (Patient only)
- `/book-appointment` - Book appointment page (Patient only)
- `/my-appointments` - View appointments (Patient/Doctor/Admin)
- `/doctor-dashboard` - Doctor dashboard (Doctor only)
- `/doctor-profile` - Doctor profile management (Doctor only)
- `/chat/:id` - Chat room for appointment (Patient/Doctor)
- `/admin-dashboard` - Admin dashboard (Admin only)
- `/admin-users` - User management (Admin only)

## 🔒 Security Features

- Password hashing with bcrypt
- JWT token-based authentication
- Role-based access control
- Protected routes on both frontend and backend
- CORS configuration
- Input validation with Joi

## 🐛 Troubleshooting

### Common Issues

1. **MongoDB Connection Error**
   - Ensure MongoDB is running
   - Check the `MONGO_URI` in `.env` file

2. **Port Already in Use**
   - Change the `PORT` in `.env` file
   - Or kill the process using the port

3. **CORS Errors**
   - Ensure the frontend URL matches the CORS origin in `server/index.js`
   - Default frontend port is 5173 (Vite)

4. **JWT Token Errors**
   - Ensure `JWT_SECRET` is set in `.env` file
   - Clear browser cookies/localStorage and login again

## 📄 License

This project is licensed under the ISC License.

## 👨‍💻 Development

### Scripts

**Server:**
- `npm run dev` - Start development server with nodemon

**Client:**
- `npm run dev` - Start Vite development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📧 Contact

For questions or support, please open an issue in the repository.

---

**Note:** This is a healthcare appointment management system. Ensure proper security measures and compliance with healthcare data regulations (like HIPAA) before deploying to production.

