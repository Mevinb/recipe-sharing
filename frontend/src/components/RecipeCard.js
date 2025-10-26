import React from 'react';
import { Link } from 'react-router-dom';
import { Clock, Users, Star, Heart } from 'lucide-react';

const RecipeCard = ({ recipe, onToggleFavorite, isFavorite = false }) => {
  const {
    _id,
    title,
    description,
    image,
    cookingTime,
    prepTime,
    servings,
    difficulty,
    averageRating,
    author,
    category
  } = recipe;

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

  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars.push(
        <Star key={i} size={16} className="fill-yellow-400 text-yellow-400" />
      );
    }

    if (hasHalfStar) {
      stars.push(
        <Star key="half" size={16} className="fill-yellow-400 text-yellow-400 opacity-50" />
      );
    }

    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
      stars.push(
        <Star key={`empty-${i}`} size={16} className="text-gray-300" />
      );
    }

    return stars;
  };

  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 overflow-hidden">
      {/* Image */}
      <div className="relative h-48 bg-gray-200">
        {image ? (
          <img 
            src={image} 
            alt={title}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary-100 to-primary-200">
            <span className="text-primary-600 text-lg font-semibold">
              {title.charAt(0).toUpperCase()}
            </span>
          </div>
        )}
        
        {/* Category badge */}
        <div className="absolute top-3 left-3">
          <span className="bg-white bg-opacity-90 text-gray-800 px-2 py-1 rounded-full text-xs font-semibold">
            {category}
          </span>
        </div>

        {/* Favorite button */}
        {onToggleFavorite && (
          <button
            onClick={(e) => {
              e.preventDefault();
              onToggleFavorite(_id);
            }}
            className="absolute top-3 right-3 p-2 bg-white bg-opacity-90 rounded-full hover:bg-opacity-100 transition-colors"
          >
            <Heart 
              size={20} 
              className={isFavorite ? 'fill-red-500 text-red-500' : 'text-gray-600'} 
            />
          </button>
        )}
      </div>

      {/* Content */}
      <div className="p-4">
        {/* Title and Description */}
        <Link to={`/recipe/${_id}`} className="block group">
          <h3 className="text-lg font-semibold text-gray-900 group-hover:text-primary-600 transition-colors mb-2 line-clamp-2">
            {title}
          </h3>
          <p className="text-gray-600 text-sm mb-4 line-clamp-2">
            {description}
          </p>
        </Link>

        {/* Recipe Info */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-4 text-sm text-gray-500">
            <div className="flex items-center space-x-1">
              <Clock size={16} />
              <span>{cookingTime + prepTime}m</span>
            </div>
            <div className="flex items-center space-x-1">
              <Users size={16} />
              <span>{servings}</span>
            </div>
          </div>
          
          <span className={`px-2 py-1 rounded-full text-xs font-semibold ${getDifficultyColor(difficulty)}`}>
            {difficulty}
          </span>
        </div>

        {/* Rating */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-1">
            <div className="flex items-center space-x-1">
              {renderStars(averageRating)}
            </div>
            <span className="text-sm text-gray-600 ml-1">
              ({averageRating?.toFixed(1) || '0.0'})
            </span>
          </div>

          {/* Author */}
          {author && (
            <Link 
              to={`/profile/${author._id}`}
              className="text-sm text-gray-500 hover:text-primary-600 transition-colors"
            >
              by {author.firstName} {author.lastName}
            </Link>
          )}
        </div>
      </div>
    </div>
  );
};

export default RecipeCard;