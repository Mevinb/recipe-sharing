import React from 'react';
import { useParams } from 'react-router-dom';
import { useQuery } from 'react-query';
import { User, MapPin, Calendar, BookOpen, Heart, Users } from 'lucide-react';
import { userService } from '../services/recipeService';
import LoadingSpinner from '../components/LoadingSpinner';

const Profile = () => {
  const { id } = useParams();

  const { data: userProfile, isLoading, error } = useQuery(
    ['userProfile', id],
    () => userService.getUserProfile(id),
    {
      enabled: !!id
    }
  );

  if (isLoading) {
    return <LoadingSpinner text="Loading profile..." />;
  }

  if (error || !userProfile) {
    return (
      <div className="text-center py-12">
        <p className="text-red-600 text-lg">Profile not found or failed to load.</p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-primary-500 to-primary-600 px-8 py-12">
          <div className="flex flex-col md:flex-row items-center space-y-4 md:space-y-0 md:space-x-6">
            {/* Profile Picture */}
            <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center">
              {userProfile.profileImage ? (
                <img 
                  src={userProfile.profileImage} 
                  alt={`${userProfile.firstName} ${userProfile.lastName}`}
                  className="w-full h-full rounded-full object-cover"
                />
              ) : (
                <User size={40} className="text-primary-600" />
              )}
            </div>

            {/* Profile Info */}
            <div className="text-center md:text-left">
              <h1 className="text-3xl font-bold text-white mb-2">
                {userProfile.firstName} {userProfile.lastName}
              </h1>
              <p className="text-primary-100 mb-2">@{userProfile.username}</p>
              {userProfile.bio && (
                <p className="text-primary-50 max-w-md">
                  {userProfile.bio}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="px-8 py-6 border-b border-gray-200">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="flex items-center justify-center mb-2">
                <BookOpen size={20} className="text-primary-600" />
              </div>
              <p className="text-2xl font-bold text-gray-900">
                {userProfile.recipesCount || 0}
              </p>
              <p className="text-sm text-gray-500">Recipes</p>
            </div>
            
            <div className="text-center">
              <div className="flex items-center justify-center mb-2">
                <Heart size={20} className="text-red-500" />
              </div>
              <p className="text-2xl font-bold text-gray-900">
                {userProfile.favoriteRecipes?.length || 0}
              </p>
              <p className="text-sm text-gray-500">Favorites</p>
            </div>
            
            <div className="text-center">
              <div className="flex items-center justify-center mb-2">
                <Users size={20} className="text-blue-600" />
              </div>
              <p className="text-2xl font-bold text-gray-900">
                {userProfile.followers?.length || 0}
              </p>
              <p className="text-sm text-gray-500">Followers</p>
            </div>
            
            <div className="text-center">
              <div className="flex items-center justify-center mb-2">
                <Users size={20} className="text-green-600" />
              </div>
              <p className="text-2xl font-bold text-gray-900">
                {userProfile.following?.length || 0}
              </p>
              <p className="text-sm text-gray-500">Following</p>
            </div>
          </div>
        </div>

        {/* Additional Info */}
        <div className="px-8 py-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">About</h2>
          
          <div className="space-y-3 text-gray-600">
            <div className="flex items-center space-x-3">
              <Calendar size={18} />
              <span>
                Joined {new Date(userProfile.createdAt).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long'
                })}
              </span>
            </div>
            
            <div className="flex items-center space-x-3">
              <User size={18} />
              <span>{userProfile.email}</span>
            </div>
          </div>

          {/* Bio */}
          {userProfile.bio && (
            <div className="mt-6">
              <h3 className="text-lg font-medium text-gray-900 mb-2">Bio</h3>
              <p className="text-gray-600 leading-relaxed">
                {userProfile.bio}
              </p>
            </div>
          )}
        </div>

        {/* Favorite Recipes */}
        {userProfile.favoriteRecipes && userProfile.favoriteRecipes.length > 0 && (
          <div className="px-8 py-6 border-t border-gray-200">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">
              Favorite Recipes
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {userProfile.favoriteRecipes.slice(0, 6).map((recipe) => (
                <div 
                  key={recipe._id}
                  className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
                >
                  {recipe.image && (
                    <img 
                      src={recipe.image} 
                      alt={recipe.title}
                      className="w-full h-32 object-cover rounded-lg mb-3"
                    />
                  )}
                  <h3 className="font-medium text-gray-900 mb-1">
                    {recipe.title}
                  </h3>
                  <div className="flex items-center space-x-2 text-sm text-gray-500">
                    <span className="flex items-center space-x-1">
                      <Heart size={14} className="fill-red-500 text-red-500" />
                      <span>{recipe.averageRating?.toFixed(1) || '0.0'}</span>
                    </span>
                  </div>
                </div>
              ))}
            </div>
            
            {userProfile.favoriteRecipes.length > 6 && (
              <div className="mt-4 text-center">
                <button className="text-primary-600 hover:text-primary-700 font-medium">
                  View all favorites ({userProfile.favoriteRecipes.length})
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Profile;