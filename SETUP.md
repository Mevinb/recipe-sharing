# Recipe Sharing Platform - Setup Instructions

## Quick Start Guide

Follow these steps to get the Recipe Sharing Platform running on your local machine.

## Prerequisites Installation

### 1. Install Node.js
- Download and install Node.js from [nodejs.org](https://nodejs.org/)
- Verify installation: `node --version` and `npm --version`

### 2. Install MongoDB
Choose one of these options:

#### Option A: Local MongoDB Installation
- Download MongoDB Community Server from [mongodb.com](https://www.mongodb.com/try/download/community)
- Follow installation instructions for your operating system
- Start MongoDB service

#### Option B: MongoDB Atlas (Cloud)
- Sign up for free at [mongodb.com/atlas](https://www.mongodb.com/atlas)
- Create a new cluster
- Get your connection string

## Project Setup

### 1. Navigate to Project Directory
```bash
cd d:\capstone\recipe-sharing-platform
```

### 2. Backend Setup
```bash
cd backend
npm install
```

### 3. Configure Environment Variables
Edit the `.env` file in the backend directory:

**For Local MongoDB:**
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/recipe-sharing
JWT_SECRET=your_super_secret_jwt_key_here_make_it_very_long_and_secure
JWT_EXPIRE=7d
NODE_ENV=development
```

**For MongoDB Atlas:**
```env
PORT=5000
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/recipe-sharing
JWT_SECRET=your_super_secret_jwt_key_here_make_it_very_long_and_secure
JWT_EXPIRE=7d
NODE_ENV=development
```

### 4. Frontend Setup
```bash
cd ../frontend
npm install
```

## Running the Application

### 1. Start Backend Server
Open first terminal:
```bash
cd backend
npm run dev
```
✅ Backend should start on `http://localhost:5000`

### 2. Start Frontend Server
Open second terminal:
```bash
cd frontend
npm start
```
✅ Frontend should open automatically at `http://localhost:3000`

## Verification Steps

### 1. Check Backend
- Visit `http://localhost:5000` - should see a 404 message (this is normal)
- Check terminal for "MongoDB connected successfully" message

### 2. Check Frontend
- Visit `http://localhost:3000` - should see the Recipe Sharing Platform homepage
- Try registering a new account
- Create your first recipe

## Common Issues & Solutions

### MongoDB Connection Issues
- **Local MongoDB**: Ensure MongoDB service is running
- **Atlas**: Check your connection string and network access settings

### Port Already in Use
- **Backend (5000)**: Change PORT in `.env` file
- **Frontend (3000)**: React will prompt to use a different port

### NPM Install Errors
- Try deleting `node_modules` and `package-lock.json`, then run `npm install` again
- Ensure you have the latest version of Node.js

## Available Scripts

### Backend Scripts
- `npm start` - Start production server
- `npm run dev` - Start development server with nodemon
- `npm test` - Run tests (if available)

### Frontend Scripts
- `npm start` - Start development server
- `npm run build` - Build for production
- `npm test` - Run tests
- `npm run eject` - Eject from Create React App (⚠️ irreversible)

## Features to Test

1. **User Registration/Login**
   - Create account → Login → Access protected routes

2. **Recipe Creation**
   - Create recipe → View on home page → Edit/Delete

3. **Social Features**
   - Rate recipes → Add comments → View user profiles

4. **Search & Filter**
   - Search recipes → Apply filters → Test pagination

## Development Tips

- Use React Developer Tools browser extension
- MongoDB Compass for database visualization
- Postman for API testing
- VS Code extensions: ES7+ React/Redux/React-Native snippets

## Production Deployment

### Backend (Heroku/Railway/DigitalOcean)
1. Set production environment variables
2. Update MONGODB_URI for production database
3. Deploy backend code

### Frontend (Netlify/Vercel)
1. Build the app: `npm run build`
2. Deploy build folder
3. Set REACT_APP_API_URL environment variable

## Need Help?

- Check console errors in browser dev tools
- Review terminal logs for error messages
- Ensure all dependencies are properly installed
- Verify environment variables are set correctly

**Happy coding! 🚀**