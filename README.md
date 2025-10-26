# Recipe Sharing Platform

A full-stack MERN (MongoDB, Express.js, React, Node.js) application for sharing and discovering recipes. Users can create accounts, share their favorite recipes, rate and comment on others' recipes, and build a community around cooking.

## 🌟 Features

### User Authentication
- User registration and login
- JWT-based authentication
- Protected routes and user sessions

### Recipe Management
- Create, read, update, and delete recipes
- Rich recipe details with ingredients, instructions, cooking times
- Recipe categorization and difficulty levels
- Image support for recipes
- Tag system for better discoverability

### Social Features
- Rate recipes (1-5 stars)
- Comment on recipes
- User profiles
- Follow/unfollow other users
- Favorite recipes

### Search & Discovery
- Search recipes by title, ingredients, or cuisine
- Filter by category, difficulty, and cuisine type
- Pagination for large result sets

### Responsive Design
- Mobile-first design approach
- Clean and modern UI with Tailwind CSS
- Optimized for all device sizes

## 🛠️ Tech Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web application framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling
- **JWT** - Authentication tokens
- **bcryptjs** - Password hashing
- **express-validator** - Input validation

### Frontend
- **React** - Frontend library
- **React Router** - Client-side routing
- **React Query** - Data fetching and caching
- **React Hook Form** - Form handling
- **Tailwind CSS** - Utility-first CSS framework
- **Lucide React** - Icon library
- **React Hot Toast** - Toast notifications

## 📁 Project Structure

```
recipe-sharing-platform/
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── .env
│   ├── package.json
│   └── server.js
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── hooks/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.js
│   │   └── index.js
│   ├── package.json
│   └── tailwind.config.js
└── README.md
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local installation or MongoDB Atlas)
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd recipe-sharing-platform
   ```

2. **Backend Setup**
   ```bash
   cd backend
   npm install
   ```

3. **Environment Variables**
   Create a `.env` file in the backend directory:
   ```env
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/recipe-sharing
   JWT_SECRET=your_super_secret_jwt_key_here
   JWT_EXPIRE=7d
   NODE_ENV=development
   ```

4. **Frontend Setup**
   ```bash
   cd ../frontend
   npm install
   ```

### Running the Application

1. **Start MongoDB**
   - If using local MongoDB: `mongod`
   - If using MongoDB Atlas: Update the connection string in `.env`

2. **Start the Backend Server**
   ```bash
   cd backend
   npm run dev
   ```
   The backend will run on `http://localhost:5000`

3. **Start the Frontend Development Server**
   ```bash
   cd frontend
   npm start
   ```
   The frontend will run on `http://localhost:3000`

## 📝 API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user

### Recipes
- `GET /api/recipes` - Get all recipes (with filters and pagination)
- `GET /api/recipes/:id` - Get single recipe
- `POST /api/recipes` - Create new recipe (protected)
- `PUT /api/recipes/:id` - Update recipe (protected)
- `DELETE /api/recipes/:id` - Delete recipe (protected)
- `POST /api/recipes/:id/rate` - Rate recipe (protected)
- `POST /api/recipes/:id/comment` - Add comment (protected)
- `GET /api/recipes/user/my-recipes` - Get user's recipes (protected)

### Users
- `GET /api/users/:id` - Get user profile
- `PUT /api/users/profile` - Update profile (protected)
- `POST /api/users/favorites/:recipeId` - Add to favorites (protected)
- `DELETE /api/users/favorites/:recipeId` - Remove from favorites (protected)
- `POST /api/users/follow/:userId` - Follow user (protected)
- `POST /api/users/unfollow/:userId` - Unfollow user (protected)

## 🎯 Usage

### For Users
1. **Register/Login**: Create an account or login with existing credentials
2. **Browse Recipes**: Explore recipes on the home page, use search and filters
3. **View Recipe Details**: Click on any recipe to see full details, ingredients, and instructions
4. **Rate & Comment**: Share your thoughts and rate recipes
5. **Create Recipes**: Share your own culinary creations
6. **Manage Profile**: Update your profile information and view your recipe collection

### For Developers
- The codebase follows modern React patterns with hooks and functional components
- Backend uses Express.js with middleware for authentication and validation
- Database models are well-structured with Mongoose schemas
- API responses follow RESTful conventions
- Error handling is implemented throughout the application

## 🔒 Security Features

- Password hashing with bcryptjs
- JWT token-based authentication
- Input validation and sanitization
- Protected routes and middleware
- CORS configuration
- Environment variable usage for sensitive data

## 🎨 UI/UX Features

- Responsive design that works on all devices
- Clean and modern interface
- Loading states and error handling
- Toast notifications for user feedback
- Smooth transitions and hover effects
- Intuitive navigation and user flow

## 🚀 Deployment

### Backend Deployment (e.g., Heroku, Railway)
1. Set environment variables in your hosting platform
2. Ensure MongoDB connection string is updated for production
3. Deploy the backend folder

### Frontend Deployment (e.g., Netlify, Vercel)
1. Build the React app: `npm run build`
2. Deploy the build folder
3. Configure environment variables for API URL

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Commit your changes: `git commit -m 'Add some feature'`
4. Push to the branch: `git push origin feature-name`
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- Tailwind CSS for the beautiful styling system
- Lucide React for the clean icons
- React Query for efficient data management
- Express.js community for excellent documentation

## 📞 Support

If you encounter any issues or have questions, please:
1. Check the existing issues in the repository
2. Create a new issue with detailed information
3. Provide steps to reproduce any bugs

---

**Happy Cooking! 👨‍🍳👩‍🍳**