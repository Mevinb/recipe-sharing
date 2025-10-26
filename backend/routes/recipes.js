const express = require('express');
const { body } = require('express-validator');
const {
  getAllRecipes,
  getRecipeById,
  createRecipe,
  updateRecipe,
  deleteRecipe,
  rateRecipe,
  addComment,
  getUserRecipes
} = require('../controllers/recipeController');
const auth = require('../middleware/auth');

const router = express.Router();

// Validation rules
const recipeValidation = [
  body('title')
    .notEmpty()
    .withMessage('Title is required')
    .isLength({ max: 100 })
    .withMessage('Title cannot exceed 100 characters')
    .trim(),
  body('description')
    .notEmpty()
    .withMessage('Description is required')
    .isLength({ max: 500 })
    .withMessage('Description cannot exceed 500 characters')
    .trim(),
  body('ingredients')
    .isArray({ min: 1 })
    .withMessage('At least one ingredient is required'),
  body('instructions')
    .isArray({ min: 1 })
    .withMessage('At least one instruction is required'),
  body('cookingTime')
    .isInt({ min: 1 })
    .withMessage('Cooking time must be at least 1 minute'),
  body('prepTime')
    .isInt({ min: 1 })
    .withMessage('Preparation time must be at least 1 minute'),
  body('servings')
    .isInt({ min: 1 })
    .withMessage('Servings must be at least 1'),
  body('difficulty')
    .isIn(['Easy', 'Medium', 'Hard'])
    .withMessage('Difficulty must be Easy, Medium, or Hard'),
  body('category')
    .isIn(['Breakfast', 'Lunch', 'Dinner', 'Dessert', 'Snack', 'Appetizer', 'Beverage'])
    .withMessage('Invalid category'),
  body('cuisine')
    .notEmpty()
    .withMessage('Cuisine is required')
    .trim()
];

const ratingValidation = [
  body('rating')
    .isInt({ min: 1, max: 5 })
    .withMessage('Rating must be between 1 and 5')
];

const commentValidation = [
  body('text')
    .notEmpty()
    .withMessage('Comment text is required')
    .isLength({ max: 500 })
    .withMessage('Comment cannot exceed 500 characters')
    .trim()
];

// Public routes
router.get('/', getAllRecipes);
router.get('/:id', getRecipeById);

// Protected routes
router.post('/', auth, recipeValidation, createRecipe);
router.put('/:id', auth, recipeValidation, updateRecipe);
router.delete('/:id', auth, deleteRecipe);
router.post('/:id/rate', auth, ratingValidation, rateRecipe);
router.post('/:id/comment', auth, commentValidation, addComment);
router.get('/user/my-recipes', auth, getUserRecipes);

module.exports = router;