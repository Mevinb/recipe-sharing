import React, { useState } from 'react';
import { useQuery } from 'react-query';
import { Link } from 'react-router-dom';
import { Plus, Search, Edit, Trash2 } from 'lucide-react';
import { toast } from 'react-hot-toast';
import { recipeService } from '../services/recipeService';
import RecipeCard from '../components/RecipeCard';
import LoadingSpinner from '../components/LoadingSpinner';

const MyRecipes = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const { data: recipes, isLoading, error, refetch } = useQuery(
    'myRecipes',
    recipeService.getUserRecipes
  );

  const handleDeleteRecipe = async (recipeId, recipeName) => {
    if (window.confirm(`Are you sure you want to delete "${recipeName}"?`)) {
      try {
        await recipeService.deleteRecipe(recipeId);
        toast.success('Recipe deleted successfully');
        refetch();
      } catch (error) {
        toast.error('Failed to delete recipe');
      }
    }
  };

  const filteredRecipes = recipes?.filter(recipe =>
    recipe.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    recipe.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
    recipe.category.toLowerCase().includes(searchTerm.toLowerCase())
  ) || [];

  if (isLoading) {
    return <LoadingSpinner text="Loading your recipes..." />;
  }

  if (error) {
    return (
      <div className="text-center py-12">
        <p className="text-red-600 text-lg">Failed to load your recipes. Please try again.</p>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">My Recipes</h1>
          <p className="text-gray-600">
            Manage and share your culinary creations
          </p>
        </div>
        <Link
          to="/create-recipe"
          className="flex items-center space-x-2 bg-primary-600 text-white px-6 py-3 rounded-lg hover:bg-primary-700 transition-colors mt-4 md:mt-0"
        >
          <Plus size={20} />
          <span>Create New Recipe</span>
        </Link>
      </div>

      {/* Search */}
      {recipes && recipes.length > 0 && (
        <div className="mb-8">
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Search your recipes..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>
        </div>
      )}

      {/* Recipes Grid */}
      {recipes && recipes.length === 0 ? (
        <div className="text-center py-16">
          <div className="bg-gray-100 rounded-full w-24 h-24 flex items-center justify-center mx-auto mb-6">
            <Plus size={32} className="text-gray-400" />
          </div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">
            No recipes yet
          </h3>
          <p className="text-gray-600 mb-8">
            Start sharing your delicious creations with the world!
          </p>
          <Link
            to="/create-recipe"
            className="inline-flex items-center space-x-2 bg-primary-600 text-white px-6 py-3 rounded-lg hover:bg-primary-700 transition-colors"
          >
            <Plus size={20} />
            <span>Create Your First Recipe</span>
          </Link>
        </div>
      ) : filteredRecipes.length === 0 && searchTerm ? (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">
            No recipes found matching "{searchTerm}"
          </p>
        </div>
      ) : (
        <>
          <div className="mb-6">
            <p className="text-gray-600">
              {filteredRecipes.length} recipe{filteredRecipes.length !== 1 ? 's' : ''}
              {searchTerm && (
                <span> matching "{searchTerm}"</span>
              )}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredRecipes.map((recipe) => (
              <div key={recipe._id} className="relative">
                <RecipeCard recipe={recipe} />
                
                {/* Action buttons overlay */}
                <div className="absolute top-4 right-4 flex space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Link
                    to={`/edit-recipe/${recipe._id}`}
                    className="bg-white bg-opacity-90 text-blue-600 p-2 rounded-full hover:bg-opacity-100 transition-colors shadow-md"
                    title="Edit recipe"
                  >
                    <Edit size={16} />
                  </Link>
                  <button
                    onClick={() => handleDeleteRecipe(recipe._id, recipe.title)}
                    className="bg-white bg-opacity-90 text-red-600 p-2 rounded-full hover:bg-opacity-100 transition-colors shadow-md"
                    title="Delete recipe"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>

                {/* Recipe stats */}
                <div className="mt-4 p-4 bg-gray-50 rounded-lg">
                  <div className="grid grid-cols-3 gap-4 text-center">
                    <div>
                      <p className="text-sm text-gray-500">Views</p>
                      <p className="font-semibold text-gray-900">-</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Ratings</p>
                      <p className="font-semibold text-gray-900">
                        {recipe.ratings?.length || 0}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Comments</p>
                      <p className="font-semibold text-gray-900">
                        {recipe.comments?.length || 0}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default MyRecipes;