const express = require('express');
const { body } = require('express-validator');
const {
  getUserProfile,
  updateProfile,
  addToFavorites,
  removeFromFavorites,
  followUser,
  unfollowUser
} = require('../controllers/userController');
const auth = require('../middleware/auth');

const router = express.Router();

// Validation rules
const profileValidation = [
  body('firstName')
    .optional()
    .notEmpty()
    .withMessage('First name cannot be empty')
    .trim(),
  body('lastName')
    .optional()
    .notEmpty()
    .withMessage('Last name cannot be empty')
    .trim(),
  body('bio')
    .optional()
    .isLength({ max: 500 })
    .withMessage('Bio cannot exceed 500 characters')
    .trim()
];

// Routes
router.get('/:id', getUserProfile);
router.put('/profile', auth, profileValidation, updateProfile);
router.post('/favorites/:recipeId', auth, addToFavorites);
router.delete('/favorites/:recipeId', auth, removeFromFavorites);
router.post('/follow/:userId', auth, followUser);
router.post('/unfollow/:userId', auth, unfollowUser);

module.exports = router;