#### Option 1: Run Both Servers Separately

**Terminal 1 - Backend:**
 
cd server
npm run dev
```
The backend server will start on `http://localhost:5000`

**Terminal 2 - Frontend:**
 
cd client
npm run dev


//admin login

Email: admin@docucenter.com
Password: admin123



# 📚 All Exams - Exam Management System

A comprehensive full-stack web application for managing exams, documents, and student tracking. This platform allows administrators to create and manage exams, while users can track their exam schedules, upload documents, and receive notifications.

![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)
![License](https://img.shields.io/badge/license-MIT-green.svg)

---

## 📋 Table of Contents

- [Features](#-features)
- [Technologies Used](#-technologies-used)
- [Project Structure](#-project-structure)
- [Prerequisites](#-prerequisites)
- [Installation & Setup](#-installation--setup)
- [Running the Application](#-running-the-application)
- [Environment Variables](#-environment-variables)
- [API Documentation](#-api-documentation)
- [Database Schema](#-database-schema)
- [Contributing](#-contributing)
- [License](#-license)

---

## ✨ Features

### User Features
- 🔐 **Authentication & Authorization** - Secure user registration and login with JWT
- 📅 **Exam Tracking** - View upcoming exams with countdown timers
- 📄 **Document Management** - Upload, view, and manage documents
- 🔔 **Notifications** - Real-time notifications for exam updates
- 👤 **Profile Management** - Update user profile and settings
- 🌓 **Dark Mode** - Toggle between light and dark themes

### Admin Features
- ➕ **Exam Creation** - Create exams manually or through document processing
- 🔍 **Exam Search** - Search and filter exams
- ✅ **Exam Approval** - Review and approve pending exams
- 📊 **Dashboard Analytics** - View system statistics and metrics
- 👥 **User Management** - Manage user accounts and permissions

### Technical Features
- 📱 **Responsive Design** - Works seamlessly on desktop and mobile devices
- ⚡ **Fast Performance** - Optimized with Vite and React
- 🎨 **Modern UI** - Beautiful interface using shadcn/ui components
- 🔒 **Secure** - Protected routes, input validation, and security headers
- 📦 **File Upload** - Support for document uploads with Cloudinary integration

---

## 🛠️ Technologies Used

### Frontend

#### Core Technologies
- **React 18.3.1** - A JavaScript library for building user interfaces
- **TypeScript 5.5.3** - Typed superset of JavaScript for better code quality
- **Vite 5.4.1** - Next-generation frontend build tool for faster development

#### UI Framework & Styling
- **Tailwind CSS 3.4.11** - Utility-first CSS framework
- **shadcn/ui** - High-quality, accessible React components built with Radix UI
- **Radix UI** - Unstyled, accessible components for building design systems
- **Lucide React** - Beautiful & consistent icon toolkit
- **next-themes** - Perfect dark mode support

#### State Management & Data Fetching
- **Zustand 4.4.7** - Lightweight state management solution
- **TanStack Query (React Query) 5.56.2** - Powerful data synchronization for React
- **React Router DOM 6.26.2** - Declarative routing for React applications

#### Form Management
- **React Hook Form 7.53.0** - Performant, flexible forms with easy validation
- **Zod 3.23.8** - TypeScript-first schema validation
- **@hookform/resolvers** - Validation resolvers for React Hook Form

#### Additional Libraries
- **date-fns 3.6.0** - Modern JavaScript date utility library
- **recharts 2.12.7** - Composable charting library for React
- **embla-carousel-react** - Lightweight carousel library
- **react-easy-crop** - Image cropping component
- **sonner** - Opinionated toast component for React

### Backend

#### Core Technologies
- **Node.js** - JavaScript runtime environment
- **Express.js 4.18.2** - Fast, unopinionated web framework for Node.js
- **MongoDB** - NoSQL database for flexible data storage
- **Mongoose 7.6.3** - Elegant MongoDB object modeling for Node.js

#### Authentication & Security
- **JWT (jsonwebtoken 9.0.2)** - Token-based authentication
- **bcryptjs 2.4.3** - Password hashing library
- **Helmet 7.1.0** - Security middleware for Express
- **CORS 2.8.5** - Cross-Origin Resource Sharing middleware
- **express-rate-limit 7.1.5** - Rate limiting middleware

#### File Upload & Storage
- **Multer 1.4.5** - Middleware for handling multipart/form-data
- **Cloudinary 1.41.3** - Cloud-based image and video management
- **multer-storage-cloudinary 4.0.0** - Cloudinary storage engine for Multer

#### Utilities & Middleware
- **dotenv 16.3.1** - Environment variable management
- **Joi 17.11.0** - Schema description and data validation
- **Morgan 1.10.0** - HTTP request logger
- **compression 1.7.4** - Response compression middleware
- **node-fetch 3.3.2** - Node.js implementation of the Fetch API

#### Development Tools
- **nodemon 3.0.1** - Auto-restart development server on file changes

### Database
- **MongoDB** - NoSQL database for storing users, exams, documents, and subscriptions
- **Supabase** (Legacy) - Database and authentication service (migration in progress)

### Development Tools
- **ESLint** - Code linting and quality checks
- **PostCSS** - CSS transformation tool
- **Bun** - Fast JavaScript runtime and package manager (alternative to npm)

---

## 📁 Project Structure

```
allexams/
├── client/                      # Frontend React Application
│   ├── public/                  # Static assets
│   ├── src/
│   │   ├── components/          # Reusable React components
│   │   │   ├── admin/          # Admin-specific components
│   │   │   ├── auth/           # Authentication components
│   │   │   ├── dashboard/      # Dashboard components
│   │   │   ├── document/       # Document-related components
│   │   │   ├── layout/         # Layout components (Navbar, Footer)
│   │   │   └── ui/             # shadcn/ui components
│   │   ├── hooks/              # Custom React hooks
│   │   ├── lib/                # Utility functions and configurations
│   │   │   ├── stores/         # Zustand state stores
│   │   │   ├── api.ts          # API client configuration
│   │   │   ├── types.ts        # TypeScript type definitions
│   │   │   └── utils.ts        # Helper functions
│   │   ├── pages/              # Page components
│   │   │   ├── AdminDashboard.tsx
│   │   │   ├── Auth.tsx
│   │   │   ├── Dashboard.tsx
│   │   │   ├── Exams.tsx
│   │   │   └── ...
│   │   ├── App.tsx             # Main App component
│   │   └── main.tsx            # Application entry point
│   ├── supabase/               # Supabase configuration files
│   ├── package.json            # Frontend dependencies
│   ├── vite.config.ts          # Vite configuration
│   ├── tailwind.config.ts      # Tailwind CSS configuration
│   └── tsconfig.json           # TypeScript configuration
│
├── server/                      # Backend Node.js Application
│   ├── middleware/             # Express middleware
│   │   └── auth.js            # Authentication middleware
│   ├── models/                 # MongoDB/Mongoose models
│   │   ├── User.js
│   │   ├── Exam.js
│   │   ├── Document.js
│   │   ├── PendingExam.js
│   │   └── Subscription.js
│   ├── routes/                 # Express route handlers
│   │   ├── auth.js            # Authentication routes
│   │   ├── exams.js           # Exam management routes
│   │   ├── documents.js       # Document routes
│   │   ├── users.js           # User management routes
│   │   └── admin.js           # Admin routes
│   ├── scripts/               # Utility scripts
│   │   └── seedDatabase.js    # Database seeding script
│   ├── uploads/               # Uploaded files directory
│   ├── utils/                 # Utility functions
│   │   ├── jwt.js            # JWT utilities
│   │   └── validation.js     # Input validation helpers
│   ├── index.js              # Server entry point
│   ├── package.json          # Backend dependencies
│   └── .env.sample           # Environment variables template
│
└── README.md                   # Project documentation
```

---

## 📋 Prerequisites

Before you begin, ensure you have the following installed on your system:

- **Node.js** (v16 or higher) - [Download here](https://nodejs.org/)
- **npm** (comes with Node.js) or **Bun** - [Download Bun here](https://bun.sh/)
- **MongoDB** (v4.4 or higher) - [Download here](https://www.mongodb.com/try/download/community)
- **Git** - [Download here](https://git-scm.com/)

### Optional
- **MongoDB Compass** - GUI for MongoDB (recommended for beginners)
- **Postman** - API testing tool
- **VS Code** - Recommended code editor

---

## 🚀 Installation & Setup

### 1. Clone the Repository

```bash
git clone https://github.com/Shiom45Ghalme/All-Exams.git
cd All-Exams
```

### 2. Backend Setup

#### 2.1 Navigate to Server Directory
```bash
cd server
```

#### 2.2 Install Dependencies
```bash
npm install
```

#### 2.3 Configure Environment Variables
Create a `.env` file in the `server` directory:

```bash
# Copy the sample environment file
cp .env.sample .env
```

Edit the `.env` file with your configuration:

```env
# Environment Configuration
NODE_ENV=development
PORT=5000

# MongoDB Connection
MONGODB_URI=mongodb://localhost:27017/allexams

# JWT Configuration
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
JWT_REFRESH_SECRET=your-super-secret-refresh-key-change-this-in-production
JWT_EXPIRE=24h
JWT_REFRESH_EXPIRE=7d

# Cloudinary Configuration (Optional - for file uploads)
CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret

# CORS Configuration
CLIENT_URL=http://localhost:8080

# Rate Limiting
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100
```

#### 2.4 Start MongoDB

**Windows:**
```bash
# Check if MongoDB is running
Get-Service MongoDB

# Start MongoDB if not running
net start MongoDB
```

**macOS:**
```bash
brew services start mongodb-community
```

**Linux:**
```bash
sudo systemctl start mongod
```

#### 2.5 Seed the Database (Optional)
```bash
npm run seed
```

### 3. Frontend Setup

#### 3.1 Navigate to Client Directory
```bash
cd ../client
```

#### 3.2 Install Dependencies
```bash
npm install
```

Or if you're using Bun:
```bash
bun install
```

#### 3.3 Configure Environment Variables
Create a `.env` file in the `client` directory:

```env
# API Configuration
VITE_API_URL=http://localhost:5000/api

# Supabase Configuration (if using Supabase features)
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

---

## 🎯 Running the Application

### Development Mode

#### Option 1: Run Both Servers Separately

**Terminal 1 - Backend:**
```bash
cd server
npm run dev
```
The backend server will start on `http://localhost:5000`

**Terminal 2 - Frontend:**
```bash
cd client
npm run dev
```
The frontend will start on `http://localhost:8080`

#### Option 2: Using PowerShell (Windows)

```powershell
# Terminal 1 - Backend
cd c:\path\to\All-Exams\server
npm run dev

# Terminal 2 - Frontend
cd c:\path\to\All-Exams\client
npm run dev
```

### Production Mode

#### Build Frontend
```bash
cd client
npm run build
```

#### Start Backend
```bash
cd server
npm start
```

### Accessing the Application

- **Frontend:** http://localhost:8080
- **Backend API:** http://localhost:5000/api
- **MongoDB:** mongodb://localhost:27017/allexams

---

## 🔐 Environment Variables

### Backend (.env)

| Variable | Description | Default | Required |
|----------|-------------|---------|----------|
| `NODE_ENV` | Environment mode | `development` | Yes |
| `PORT` | Server port | `5000` | Yes |
| `MONGODB_URI` | MongoDB connection string | `mongodb://localhost:27017/allexams` | Yes |
| `JWT_SECRET` | Secret key for JWT tokens | - | Yes |
| `JWT_REFRESH_SECRET` | Secret key for refresh tokens | - | Yes |
| `JWT_EXPIRE` | JWT token expiration time | `24h` | Yes |
| `JWT_REFRESH_EXPIRE` | Refresh token expiration | `7d` | Yes |
| `CLOUDINARY_CLOUD_NAME` | Cloudinary cloud name | - | No |
| `CLOUDINARY_API_KEY` | Cloudinary API key | - | No |
| `CLOUDINARY_API_SECRET` | Cloudinary API secret | - | No |
| `CLIENT_URL` | Frontend URL for CORS | `http://localhost:8080` | Yes |
| `RATE_LIMIT_WINDOW_MS` | Rate limit window | `900000` | No |
| `RATE_LIMIT_MAX_REQUESTS` | Max requests per window | `100` | No |

### Frontend (.env)

| Variable | Description | Required |
|----------|-------------|----------|
| `VITE_API_URL` | Backend API URL | Yes |
| `VITE_SUPABASE_URL` | Supabase project URL | No |
| `VITE_SUPABASE_ANON_KEY` | Supabase anonymous key | No |

---

## 📡 API Documentation

### Base URL
```
http://localhost:5000/api
```

### Authentication Endpoints

#### Register User
```http
POST /api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "securePassword123"
}
```

#### Login
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "securePassword123"
}
```

#### Get Current User
```http
GET /api/auth/me
Authorization: Bearer <token>
```

### Exam Endpoints

#### Get All Exams
```http
GET /api/exams
Authorization: Bearer <token>
```

#### Get Exam by ID
```http
GET /api/exams/:id
Authorization: Bearer <token>
```

#### Create Exam (Admin Only)
```http
POST /api/exams
Authorization: Bearer <token>
Content-Type: application/json

{
  "title": "Mathematics Final Exam",
  "description": "Year-end mathematics examination",
  "date": "2025-12-15",
  "subject": "Mathematics",
  "duration": 180
}
```

#### Update Exam (Admin Only)
```http
PUT /api/exams/:id
Authorization: Bearer <token>
Content-Type: application/json
```

#### Delete Exam (Admin Only)
```http
DELETE /api/exams/:id
Authorization: Bearer <token>
```

### Document Endpoints

#### Upload Document
```http
POST /api/documents/upload
Authorization: Bearer <token>
Content-Type: multipart/form-data

file: <file>
title: "ID Card"
type: "identification"
```

#### Get User Documents
```http
GET /api/documents
Authorization: Bearer <token>
```

#### Delete Document
```http
DELETE /api/documents/:id
Authorization: Bearer <token>
```

### Admin Endpoints

#### Get Pending Exams
```http
GET /api/admin/pending-exams
Authorization: Bearer <admin-token>
```

#### Approve Exam
```http
POST /api/admin/approve-exam/:id
Authorization: Bearer <admin-token>
```

#### Get System Statistics
```http
GET /api/admin/stats
Authorization: Bearer <admin-token>
```

---

## 🗄️ Database Schema

### User Model
```javascript
{
  name: String (required),
  email: String (required, unique),
  password: String (required, hashed),
  role: String (enum: ['user', 'admin'], default: 'user'),
  isEmailVerified: Boolean (default: false),
  profilePicture: String,
  createdAt: Date,
  updatedAt: Date
}
```

### Exam Model
```javascript
{
  title: String (required),
  description: String,
  date: Date (required),
  subject: String (required),
  duration: Number (in minutes),
  examBoard: String,
  eligibility: String,
  applicationDeadline: Date,
  examFee: Number,
  syllabus: [String],
  importantDates: [{
    event: String,
    date: Date
  }],
  status: String (enum: ['upcoming', 'ongoing', 'completed']),
  createdBy: ObjectId (ref: 'User'),
  isApproved: Boolean (default: false),
  createdAt: Date,
  updatedAt: Date
}
```

### Document Model
```javascript
{
  userId: ObjectId (ref: 'User', required),
  title: String (required),
  type: String (enum: ['identification', 'certificate', 'other']),
  fileUrl: String (required),
  cloudinaryId: String,
  fileSize: Number,
  mimeType: String,
  uploadDate: Date,
  createdAt: Date,
  updatedAt: Date
}
```

### PendingExam Model
```javascript
{
  examData: Object (required),
  sourceDocument: ObjectId (ref: 'Document'),
  submittedBy: ObjectId (ref: 'User'),
  status: String (enum: ['pending', 'approved', 'rejected']),
  reviewedBy: ObjectId (ref: 'User'),
  reviewNotes: String,
  createdAt: Date,
  updatedAt: Date
}
```

### Subscription Model
```javascript
{
  userId: ObjectId (ref: 'User', required),
  examId: ObjectId (ref: 'Exam', required),
  notificationPreferences: {
    email: Boolean (default: true),
    sms: Boolean (default: false),
    push: Boolean (default: true)
  },
  reminderDays: [Number],
  isActive: Boolean (default: true),
  createdAt: Date,
  updatedAt: Date
}
```

---

## 🧪 Testing

### Run Backend Tests
```bash
cd server
npm test
```

### Run Frontend Tests
```bash
cd client
npm test
```

---

## 🐛 Troubleshooting

### Common Issues

#### 1. MongoDB Connection Error
```
Error: connect ECONNREFUSED 127.0.0.1:27017
```
**Solution:** Make sure MongoDB is running
```bash
# Windows
net start MongoDB

# macOS
brew services start mongodb-community

# Linux
sudo systemctl start mongod
```

#### 2. Port Already in Use
```
Error: listen EADDRINUSE: address already in use :::5000
```
**Solution:** Kill the process using the port or change the port in `.env`
```bash
# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# macOS/Linux
lsof -ti:5000 | xargs kill -9
```

#### 3. Module Not Found
```
Error: Cannot find module 'xyz'
```
**Solution:** Reinstall dependencies
```bash
rm -rf node_modules package-lock.json
npm install
```

#### 4. CORS Issues
**Solution:** Make sure `CLIENT_URL` in backend `.env` matches your frontend URL

#### 5. JWT Token Errors
**Solution:** Clear browser localStorage and login again
```javascript
// In browser console
localStorage.clear()
```

---

## 🤝 Contributing

We welcome contributions! Please follow these steps:

1. Fork the repository
2. Create a new branch (`git checkout -b feature/amazing-feature`)
3. Make your changes
4. Commit your changes (`git commit -m 'Add amazing feature'`)
5. Push to the branch (`git push origin feature/amazing-feature`)
6. Open a Pull Request

### Coding Standards
- Use TypeScript for frontend code
- Follow ESLint rules
- Write meaningful commit messages
- Add comments for complex logic
- Update documentation for new features

---

## 📝 Scripts Reference

### Backend Scripts
```bash
npm start          # Start production server
npm run dev        # Start development server with nodemon
npm run seed       # Seed database with sample data
```

### Frontend Scripts
```bash
npm run dev        # Start Vite development server
npm run build      # Build for production
npm run build:dev  # Build for development
npm run preview    # Preview production build
npm run lint       # Run ESLint
```

---

## 🔒 Security

- Passwords are hashed using bcryptjs
- JWT tokens for authentication
- HTTP-only cookies for refresh tokens
- Helmet.js for security headers
- Rate limiting on API endpoints
- Input validation using Joi
- CORS protection
- SQL injection prevention with Mongoose

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 👥 Authors

- **Shiom Ghalme** - [GitHub](https://github.com/Shiom45Ghalme)

---

## 🙏 Acknowledgments

- [shadcn/ui](https://ui.shadcn.com/) for the amazing component library
- [Radix UI](https://www.radix-ui.com/) for accessible components
- [TanStack Query](https://tanstack.com/query) for data fetching
- [Vite](https://vitejs.dev/) for the blazing fast build tool
- [Express.js](https://expressjs.com/) for the robust backend framework
- [MongoDB](https://www.mongodb.com/) for the flexible database solution

---

## 📞 Support

If you have any questions or need help, please:
- Open an issue on [GitHub](https://github.com/Shiom45Ghalme/All-Exams/issues)
- Contact the maintainer at [your-email@example.com]

---

## 🗺️ Roadmap

- [ ] Email notifications for exam reminders
- [ ] SMS notifications integration
- [ ] Advanced search and filtering
- [ ] Export exam data to PDF
- [ ] Mobile app (React Native)
- [ ] Integration with popular exam boards
- [ ] AI-powered exam recommendations
- [ ] Multi-language support
- [ ] Payment gateway integration
- [ ] Social media sharing

---

**Made with ❤️ by Shiom Ghalme**

**Star ⭐ this repository if you find it helpful!**
