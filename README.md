# Task Management Application

## Overview
This is a full-stack task management application that allows users to sign up, log in, and manage tasks with features like creating, updating, deleting, and viewing tasks. The frontend is built with React and Redux for a responsive, interactive UI, while the backend is a Node.js Express API with secure authentication and task management endpoints.

## Features
- **User Authentication**: Sign up and log in with JWT-based authentication, storing tokens in cookies.
- **Task Management**: Create, read, update, and delete tasks with fields for title, description, due date, priority, and status.
- **Responsive UI**: Frontend built with React, TypeScript, Tailwind CSS, and shadcn components for a modern, user-friendly interface.
- **State Management**: Redux for managing tasks and authentication state.
- **API Integration**: RESTful API with endpoints for authentication (`/api/auth`) and tasks (`/api/tasks`).

## Tech Stack
- **Frontend**:
  - React
  - TypeScript
  - Redux (with `@reduxjs/toolkit`)
  - Tailwind CSS
  - shadcn UI components (e.g., Dialog, Table)
  - Axios or Fetch for API calls
- **Backend**:
  - Node.js with Express
  - PostgreSQL/MongoDB (with Prisma/Mongoose)
  - JWT for authentication
  - dotenv for environment variables
- **Tools**:
  - Git for version control
  - npm for package management
  - Docker (optional for containerized deployment)

## Prerequisites
- Node.js (v16 or higher)
- npm (v8 or higher)
- PostgreSQL (if using) or MongoDB
- Git

## Project Structure
```
task-management-app/
├── backend/
│   ├── src/
│   │   ├── controllers/
│   │   │   ├── authController.js
│   │   │   ├── taskController.js
│   │   ├── models/ (or prisma/ for Prisma)
│   │   ├── routes/
│   │   │   ├── authRoutes.js
│   │   │   ├── taskRoutes.js
│   │   ├── index.js
│   │   ├── package.json
│   │   ├── .env
│   ├── frontend/
│   │   ├── src/
│   │   │   ├── components/
│   │   │   │   ├── Tasks.jsx
│   │   │   ├── redux/
│   │   │   │   ├── slices/
│   │   │   │   │   ├── authSlice.js
│   │   │   │   │   ├── taskSlice.js
│   │   │   │   ├── store.js
│   │   │   ├── api/
│   │   │   │   ├── authApi.js
│   │   │   │   ├── taskApi.js
│   │   │   ├── App.jsx
│   │   │   ├── index.css
│   │   ├── package.json
│   │   ├── .env
├── README.md
```

## Setup Instructions

### Backend Setup
1. **Navigate to the backend directory**:
   ```bash
   cd backend
   ```
2. **Install dependencies**:
   ```bash
   npm install
   ```
3. **Set up environment variables**:
   Create a `.env` file in the `backend/` directory with:
   ```
   API_URL=http://localhost:4000
   DATABASE_URL=your_database_connection_string
   JWT_SECRET=your_jwt_secret
   ```
   - Replace `your_database_connection_string` with your PostgreSQL/MongoDB connection string.
   - Replace `your_jwt_secret` with a secure secret for JWT.
4. **Set up the database**:
   - For PostgreSQL with Prisma:
     ```bash
     npx prisma migrate dev
     ```
   - For MongoDB with Mongoose, ensure your MongoDB server is running.
5. **Start the backend server**:
   ```bash
   npm run dev
   ```
   The backend will run on `http://localhost:4000`.

### Frontend Setup
1. **Navigate to the frontend directory**:
   ```bash
   cd frontend
   ```
2. **Install dependencies**:
   ```bash
   npm install
   ```
3. **Set up environment variables**:
   Create a `.env` file in the `frontend/` directory with:
   ```
   REACT_APP_API_URL=http://localhost:4000
   ```
4. **Start the frontend development server**:
   ```bash
   npm start
   ```
   The frontend will run on `http://localhost:3000`.

### Running Both Simultaneously
To run both frontend and backend concurrently:
1. In the root directory, install `concurrently`:
   ```bash
   npm install concurrently
   ```
2. Update the root `package.json` (create one if it doesn’t exist) with:
   ```json
   {
     "scripts": {
       "dev": "concurrently \"cd backend && npm run dev\" \"cd frontend && npm start\""
     }
   }
   ```
3. Run:
   ```bash
   npm run dev
   ```

## Usage
1. **Sign Up**: Navigate to `http://localhost:3000/signup` to create a new user account.
2. **Log In**: Go to `http://localhost:3000/login` to log in and receive a JWT token stored in cookies.
3. **Manage Tasks**: Access the task management page to create, view, edit, or delete tasks. Tasks include fields for title, description, due date, priority, and status.
4. **API Endpoints**:
   - **Auth**:
     - `POST /api/auth/signup` - Register a new user (name, email, password)
     - `POST /api/auth/login` - Log in and receive a JWT token
   - **Tasks**:
     - `GET /api/tasks` - Fetch all tasks (requires token)
     - `POST /api/tasks` - Create a new task (requires token)
     - `PUT /api/tasks/:id` - Update a task (requires token)
     - `DELETE /api/tasks/:id` - Delete a task (requires token)

## Deployment
- **Backend**: Deploy to a platform like Heroku, Render, or AWS. Ensure environment variables are set in the hosting platform.
- **Frontend**: Deploy to Vercel, Netlify, or AWS Amplify. Update `REACT_APP_API_URL` to point to the deployed backend URL.
