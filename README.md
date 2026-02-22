# Business Dashboard

## 🚀 Overview

Nexus Business Dashboard is a high-performance, enterprise-grade administration portal built with **React**, **Node.js**, and **PostgreSQL**. It offers a seamless experience for managing business operations, user permissions, and real-time data visualization.

Designed with a **mobile-first** approach, the dashboard features a responsive navigation system that adapts perfectly to desktop, tablet, and mobile screens.

## ✨ Key Features

- **🔐 Robust Authentication**: Secure login, registration, email verification, and password recovery flows.
- **🛡️ RBAC (Role-Based Access Control)**: Granular permissions for Admins and Standard Users.
- **📊 Interactive Analytics**: Real-time revenue growth and user activity visualization using Recharts.
- **👥 User Management**: Full CRUD operations for managing system users.
- **📱 Responsive Layouts**: 
  - **Desktop**: Optimized widescreen view with top-bar navigation.
  - **Mobile**: Intuitive dark-themed sidebar drawer for effortless navigation on the go.
- **📧 Verified Communication**: Integrated SMTP service for automated system notifications and security alerts.
- **🧪 Demo Mode**: Instant access for evaluators via a secure demo account.

## 🛠️ Technology Stack

### Frontend
- **React 19** & **TypeScript**
- **Vite** (Build Tool)
- **Tailwind CSS** (Styling)
- **Recharts** (Data Visualization)
- **React Router 7** (Routing)
- **Axios** (API Client)

### Backend
- **Node.js** & **Express**
- **Prisma ORM**
- **PostgreSQL** (Database)
- **JWT** (Stateless Authentication)
- **Zod** (Schema Validation)
- **Nodemailer** (Email Service)
- **BcryptJS** (Password Hashing)

## ⚙️ Initial Setup

### Prerequisites
- [Node.js](https://nodejs.org/) (v18 or higher)
- [PostgreSQL](https://www.postgresql.org/)
- [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)

### 1. Clone & Install
```bash
git clone https://github.com/fady-kehail/Business-dashboard
cd Business-dashboard

# Install Backend Dependencies
cd backend
npm install

# Install Frontend Dependencies
cd ../frontend
npm install
```

### 2. Backend Configuration
Create a `.env` file in the `backend` directory:
```env
PORT=5000
DATABASE_URL="postgresql://user:password@localhost:5432/nexus_db"
JWT_SECRET="your_secure_secret_here"
FRONTEND_URL=http://localhost:5173

# Email Config (Example: Ethereal/Gmail)
EMAIL_HOST=smtp.ethereal.email
EMAIL_PORT=587
EMAIL_USER=your_email
EMAIL_PASS=your_password
```

### 3. Database Initialization
```bash
cd backend
npx prisma migrate dev --name init
npm run prisma:seed
```

## 🏃 Running the Application

### Start Backend
```bash
cd backend
npm run dev
```

### Start Frontend
```bash
cd frontend
npm run dev
```

Access the dashboard at `http://localhost:5173`.

## 📂 Project Structure

```text
nexus-business-dashboard/
├── backend/                # Express API
│   ├── prisma/             # Database Schema & Migrations
│   ├── src/
│   │   ├── controllers/    # Business Logic
│   │   ├── middleware/     # Auth & Error Handling
│   │   └── routes/         # API Endpoints
├── frontend/               # React Interface
│   ├── src/
│   │   ├── components/     # UI & Layouts
│   │   ├── context/        # State Management
│   │   ├── pages/          # View Components
│   │   └── services/       # API Integration
```

## 📄 License
Distributed under the MIT License. See `LICENSE` for more information.
