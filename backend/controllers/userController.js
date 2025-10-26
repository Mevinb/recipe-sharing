const User = require('../models/User');
const Recipe = require('../models/Recipe');

// Get user profile
const getUserProfile = async (req, res) => {
  try {
    const user = await User.findById(req.params.id)
      .populate('favoriteRecipes', 'title image averageRating')
      .select('-password');

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Get user's recipes count
    const recipesCount = await Recipe.countDocuments({ author: user._id, isPublic: true });

    res.json({
      ...user.toJSON(),
      recipesCount
    });
  } catch (error) {
    console.error('Get user profile error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Update user profile
const updateProfile = async (req, res) => {
  try {
    const { firstName, lastName, bio } = req.body;

    const user = await User.findByIdAndUpdate(
      req.user._id,
      { firstName, lastName, bio },
      { new: true, runValidators: true }
    ).select('-password');

    res.json({
      message: 'Profile updated successfully',
      user
    });
  } catch (error) {
    console.error('Update profile error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Add recipe to favorites
const addToFavorites = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    const recipe = await Recipe.findById(req.params.recipeId);

    if (!recipe) {
      return res.status(404).json({ message: 'Recipe not found' });
    }

    if (user.favoriteRecipes.includes(req.params.recipeId)) {
      return res.status(400).json({ message: 'Recipe already in favorites' });
    }

    user.favoriteRecipes.push(req.params.recipeId);
    await user.save();

    res.json({ message: 'Recipe added to favorites' });
  } catch (error) {
    console.error('Add to favorites error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Remove recipe from favorites
const removeFromFavorites = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);

    user.favoriteRecipes = user.favoriteRecipes.filter(
      recipeId => recipeId.toString() !== req.params.recipeId
    );

    await user.save();

    res.json({ message: 'Recipe removed from favorites' });
  } catch (error) {
    console.error('Remove from favorites error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Follow user
const followUser = async (req, res) => {
  try {
    const userToFollow = await User.findById(req.params.userId);
    const currentUser = await User.findById(req.user._id);

    if (!userToFollow) {
      return res.status(404).json({ message: 'User not found' });
    }

    if (req.params.userId === req.user._id.toString()) {
      return res.status(400).json({ message: 'You cannot follow yourself' });
    }

    if (currentUser.following.includes(req.params.userId)) {
      return res.status(400).json({ message: 'Already following this user' });
    }

    currentUser.following.push(req.params.userId);
    userToFollow.followers.push(req.user._id);

    await currentUser.save();
    await userToFollow.save();

    res.json({ message: 'User followed successfully' });
  } catch (error) {
    console.error('Follow user error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Unfollow user
const unfollowUser = async (req, res) => {
  try {
    const userToUnfollow = await User.findById(req.params.userId);
    const currentUser = await User.findById(req.user._id);

    if (!userToUnfollow) {
      return res.status(404).json({ message: 'User not found' });
    }

    currentUser.following = currentUser.following.filter(
      userId => userId.toString() !== req.params.userId
    );

    userToUnfollow.followers = userToUnfollow.followers.filter(
      userId => userId.toString() !== req.user._id.toString()
    );

    await currentUser.save();
    await userToUnfollow.save();

    res.json({ message: 'User unfollowed successfully' });
  } catch (error) {
    console.error('Unfollow user error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = {
  getUserProfile,
  updateProfile,
  addToFavorites,
  removeFromFavorites,
  followUser,
  unfollowUser
};