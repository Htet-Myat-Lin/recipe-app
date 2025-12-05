# Recipe App

A full-stack recipe sharing application built with React and Node.js. Users can browse recipes, create accounts, and post their own recipes with images.

## Features

- 🔐 User authentication (Register/Login)
- 📝 Create and manage recipes
- 🖼️ Upload multiple images per recipe
- 📱 Responsive design

## Tech Stack

### Frontend
- React 19
- TypeScript
- Vite
- Tailwind CSS
- Flowbite React
- React Router
- Axios

### Backend
- Node.js
- Express
- TypeScript
- MongoDB (Mongoose)
- JWT Authentication
- Multer (File Upload)
- bcryptjs

## Prerequisites

- Node.js (v18 or higher)
- MongoDB (local or MongoDB Atlas)
- npm or yarn

## Installation

### 1. Clone the repository

```bash
git clone <repository-url>
cd recipe_app
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file in the `backend` directory:

```env
NODE_ENV=
PORT=
MONGO_URI=
JWT_SECRET=
JWT_EXPIRES = 
```

### 3. Frontend Setup

```bash
cd ../frontend
npm install
```

## Running the Application

### Start Backend Server

```bash
cd backend
npm run dev
```

The backend server will run on `http://localhost:3000`

### Start Frontend Development Server

```bash
cd frontend
npm run dev
```

The frontend will run on `http://localhost:5000` (or the port shown in terminal)

## Project Structure

```
recipe_app/
├── backend/
│   ├── src/
│   │   ├── config/         # Database configuration
│   │   ├── controllers/    # Route controllers
│   │   ├── middleware/     # Auth & validation middleware
│   │   ├── models/         # MongoDB models
│   │   ├── routes/         # API routes
│   │   ├── services/       # Business logic
│   │   ├── uploads/        # Uploaded images
│   │   ├── app.ts          # Express app setup
│   │   └── server.ts       # Server entry point
│   └── package.json
│
└── frontend/
    ├── src/
    │   ├── components/     # React components
    │   ├── pages/          # Page components
    │   ├── context/        # React context
    │   ├── helpers/        # Utility functions
    │   └── layouts/        # Layout components
    └── package.json



