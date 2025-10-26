import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useQuery } from 'react-query';
import { toast } from 'react-hot-toast';
import { 
  Clock, 
  Users, 
  Star, 
  Heart, 
  MessageCircle,
  Edit,
  Trash2,
  User,
  ChefHat
} from 'lucide-react';
import { recipeService } from '../services/recipeService';
import { useAuth } from '../context/AuthContext';
import LoadingSpinner from '../components/LoadingSpinner';

const RecipeDetail = () => {
  const { id } = useParams();
  const { user, isAuthenticated } = useAuth();
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');
  const [isSubmittingComment, setIsSubmittingComment] = useState(false);
  const [isSubmittingRating, setIsSubmittingRating] = useState(false);

  const { data: recipe, isLoading, error, refetch } = useQuery(
    ['recipe', id],
    () => recipeService.getRecipeById(id),
    {
      enabled: !!id
    }
  );

  const handleRating = async (newRating) => {
    if (!isAuthenticated) {
      toast.error('Please login to rate recipes');
      return;
    }

    setIsSubmittingRating(true);
    try {
      await recipeService.rateRecipe(id, newRating);
      toast.success('Rating submitted successfully!');
      refetch();
    } catch (error) {
      toast.error('Failed to submit rating');
    } finally {
      setIsSubmittingRating(false);
    }
  };

  const handleComment = async (e) => {
    e.preventDefault();
    if (!isAuthenticated) {
      toast.error('Please login to comment');
      return;
    }

    if (!comment.trim()) {
      toast.error('Please enter a comment');
      return;
    }

    setIsSubmittingComment(true);
    try {
      await recipeService.addComment(id, comment);
      toast.success('Comment added successfully!');
      setComment('');
      refetch();
    } catch (error) {
      toast.error('Failed to add comment');
    } finally {
      setIsSubmittingComment(false);
    }
  };

  const renderStars = (rating, interactive = false, onStarClick = null) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <button
          key={i}
          type="button"
          onClick={() => interactive && onStarClick && onStarClick(i)}
          disabled={!interactive || isSubmittingRating}
          className={`${interactive ? 'cursor-pointer hover:scale-110' : 'cursor-default'} transition-transform`}
        >
          <Star
            size={20}
            className={i <= rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}
          />
        </button>
      );
    }
    return stars;
  };

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'Easy':
        return 'bg-green-100 text-green-800';
      case 'Medium':
        return 'bg-yellow-100 text-yellow-800';
      case 'Hard':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  if (isLoading) {
    return <LoadingSpinner text="Loading recipe..." />;
  }

  if (error) {
    return (
      <div className="text-center py-12">
        <p className="text-red-600 text-lg">Recipe not found or failed to load.</p>
        <Link to="/" className="text-primary-600 hover:text-primary-700 mt-4 inline-block">
          ← Back to Home
        </Link>
      </div>
    );
  }

  if (!recipe) {
    return null;
  }

  const isOwner = user && recipe.author && user.id === recipe.author._id;
  const userRating = recipe.ratings?.find(r => r.user === user?.id)?.rating || 0;

  return (
    <div className="max-w-6xl mx-auto">
      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        {/* Header Image */}
        <div className="relative h-64 md:h-96 bg-gray-200">
          {recipe.image ? (
            <img 
              src={recipe.image} 
              alt={recipe.title}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary-100 to-primary-200">
              <ChefHat size={64} className="text-primary-600" />
            </div>
          )}
          
          {/* Category and Difficulty badges */}
          <div className="absolute top-4 left-4 flex space-x-2">
            <span className="bg-white bg-opacity-90 text-gray-800 px-3 py-1 rounded-full text-sm font-semibold">
              {recipe.category}
            </span>
            <span className={`px-3 py-1 rounded-full text-sm font-semibold ${getDifficultyColor(recipe.difficulty)}`}>
              {recipe.difficulty}
            </span>
          </div>

          {/* Owner actions */}
          {isOwner && (
            <div className="absolute top-4 right-4 flex space-x-2">
              <Link
                to={`/edit-recipe/${recipe._id}`}
                className="bg-white bg-opacity-90 text-gray-800 p-2 rounded-full hover:bg-opacity-100 transition-colors"
              >
                <Edit size={20} />
              </Link>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-6 md:p-8">
          {/* Title and Description */}
          <div className="mb-8">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {recipe.title}
            </h1>
            <p className="text-lg text-gray-600 mb-6">
              {recipe.description}
            </p>

            {/* Author Info */}
            {recipe.author && (
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center">
                  <User size={24} className="text-primary-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Recipe by</p>
                  <Link 
                    to={`/profile/${recipe.author._id}`}
                    className="text-lg font-semibold text-gray-900 hover:text-primary-600 transition-colors"
                  >
                    {recipe.author.firstName} {recipe.author.lastName}
                  </Link>
                </div>
              </div>
            )}

            {/* Recipe Info */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
              <div className="text-center p-4 bg-gray-50 rounded-lg">
                <Clock size={24} className="mx-auto text-primary-600 mb-2" />
                <p className="text-sm text-gray-500">Prep Time</p>
                <p className="font-semibold">{recipe.prepTime}m</p>
              </div>
              <div className="text-center p-4 bg-gray-50 rounded-lg">
                <Clock size={24} className="mx-auto text-primary-600 mb-2" />
                <p className="text-sm text-gray-500">Cook Time</p>
                <p className="font-semibold">{recipe.cookingTime}m</p>
              </div>
              <div className="text-center p-4 bg-gray-50 rounded-lg">
                <Users size={24} className="mx-auto text-primary-600 mb-2" />
                <p className="text-sm text-gray-500">Servings</p>
                <p className="font-semibold">{recipe.servings}</p>
              </div>
              <div className="text-center p-4 bg-gray-50 rounded-lg">
                <Star size={24} className="mx-auto text-primary-600 mb-2" />
                <p className="text-sm text-gray-500">Rating</p>
                <p className="font-semibold">{recipe.averageRating?.toFixed(1) || '0.0'}</p>
              </div>
            </div>

            {/* Tags */}
            {recipe.tags && recipe.tags.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-6">
                {recipe.tags.map((tag, index) => (
                  <span 
                    key={index}
                    className="bg-primary-100 text-primary-800 px-3 py-1 rounded-full text-sm"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Recipe Content */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Ingredients */}
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Ingredients</h2>
              <div className="bg-gray-50 rounded-lg p-6">
                <ul className="space-y-3">
                  {recipe.ingredients.map((ingredient, index) => (
                    <li key={index} className="flex justify-between items-center">
                      <span className="text-gray-800">{ingredient.name}</span>
                      <span className="text-gray-600 font-medium">
                        {ingredient.quantity} {ingredient.unit}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Instructions */}
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Instructions</h2>
              <div className="space-y-4">
                {recipe.instructions.map((instruction, index) => (
                  <div key={index} className="flex space-x-4">
                    <div className="flex-shrink-0 w-8 h-8 bg-primary-600 text-white rounded-full flex items-center justify-center font-semibold">
                      {instruction.step}
                    </div>
                    <p className="text-gray-800 pt-1">{instruction.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Rating Section */}
          {isAuthenticated && !isOwner && (
            <div className="mt-8 p-6 bg-gray-50 rounded-lg">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Rate this Recipe</h3>
              <div className="flex items-center space-x-2">
                <span className="text-gray-600">Your rating:</span>
                <div className="flex space-x-1">
                  {renderStars(userRating || rating, true, (newRating) => {
                    setRating(newRating);
                    handleRating(newRating);
                  })}
                </div>
                {userRating > 0 && (
                  <span className="text-sm text-gray-500 ml-4">
                    You rated this recipe {userRating} star{userRating !== 1 ? 's' : ''}
                  </span>
                )}
              </div>
            </div>
          )}

          {/* Comments Section */}
          <div className="mt-8">
            <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center space-x-2">
              <MessageCircle size={24} />
              <span>Comments ({recipe.comments?.length || 0})</span>
            </h3>

            {/* Add Comment Form */}
            {isAuthenticated ? (
              <form onSubmit={handleComment} className="mb-8">
                <textarea
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="Share your thoughts about this recipe..."
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent mb-4"
                />
                <button
                  type="submit"
                  disabled={isSubmittingComment || !comment.trim()}
                  className="bg-primary-600 text-white px-6 py-2 rounded-lg hover:bg-primary-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmittingComment ? 'Adding...' : 'Add Comment'}
                </button>
              </form>
            ) : (
              <div className="mb-8 p-4 bg-gray-50 rounded-lg text-center">
                <p className="text-gray-600">
                  <Link to="/login" className="text-primary-600 hover:text-primary-700">
                    Login
                  </Link> to add comments and rate this recipe
                </p>
              </div>
            )}

            {/* Comments List */}
            <div className="space-y-4">
              {recipe.comments && recipe.comments.length > 0 ? (
                recipe.comments.map((comment, index) => (
                  <div key={index} className="bg-white border border-gray-200 rounded-lg p-4">
                    <div className="flex items-center space-x-3 mb-2">
                      <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center">
                        <User size={16} className="text-primary-600" />
                      </div>
                      <div>
                        <p className="font-semibold text-gray-900">
                          {comment.user.firstName} {comment.user.lastName}
                        </p>
                        <p className="text-sm text-gray-500">
                          {new Date(comment.createdAt).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                    <p className="text-gray-800">{comment.text}</p>
                  </div>
                ))
              ) : (
                <p className="text-gray-500 text-center py-8">
                  No comments yet. Be the first to share your thoughts!
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RecipeDetail;