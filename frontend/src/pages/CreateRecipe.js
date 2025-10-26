import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useForm, useFieldArray } from 'react-hook-form';
import { toast } from 'react-hot-toast';
import { Plus, Minus, ArrowLeft } from 'lucide-react';
import { recipeService } from '../services/recipeService';
import { useAuth } from '../context/AuthContext';
import LoadingSpinner from '../components/LoadingSpinner';

const CreateRecipe = () => {
  const { id } = useParams(); // For editing
  const navigate = useNavigate();
  const { user } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  const [initialLoading, setInitialLoading] = useState(!!id);

  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
    setValue,
    reset
  } = useForm({
    defaultValues: {
      title: '',
      description: '',
      ingredients: [{ name: '', quantity: '', unit: '' }],
      instructions: [{ step: 1, description: '' }],
      cookingTime: '',
      prepTime: '',
      servings: '',
      difficulty: 'Easy',
      category: 'Dinner',
      cuisine: '',
      tags: '',
      image: ''
    }
  });

  const {
    fields: ingredientFields,
    append: appendIngredient,
    remove: removeIngredient
  } = useFieldArray({
    control,
    name: 'ingredients'
  });

  const {
    fields: instructionFields,
    append: appendInstruction,
    remove: removeInstruction
  } = useFieldArray({
    control,
    name: 'instructions'
  });

  // Load recipe data for editing
  useEffect(() => {
    if (id) {
      const loadRecipe = async () => {
        try {
          const recipe = await recipeService.getRecipeById(id);
          
          // Check if user owns the recipe
          if (recipe.author._id !== user?.id) {
            toast.error('You can only edit your own recipes');
            navigate('/');
            return;
          }

          // Set form values
          reset({
            title: recipe.title,
            description: recipe.description,
            ingredients: recipe.ingredients,
            instructions: recipe.instructions,
            cookingTime: recipe.cookingTime,
            prepTime: recipe.prepTime,
            servings: recipe.servings,
            difficulty: recipe.difficulty,
            category: recipe.category,
            cuisine: recipe.cuisine,
            tags: recipe.tags.join(', '),
            image: recipe.image
          });
        } catch (error) {
          toast.error('Failed to load recipe');
          navigate('/');
        } finally {
          setInitialLoading(false);
        }
      };

      loadRecipe();
    }
  }, [id, user, navigate, reset]);

  const onSubmit = async (data) => {
    setIsLoading(true);
    try {
      // Process tags
      const tags = data.tags.split(',').map(tag => tag.trim()).filter(tag => tag);
      
      // Process instructions to ensure step numbers
      const instructions = data.instructions.map((instruction, index) => ({
        ...instruction,
        step: index + 1
      }));

      const recipeData = {
        ...data,
        tags,
        instructions,
        cookingTime: parseInt(data.cookingTime),
        prepTime: parseInt(data.prepTime),
        servings: parseInt(data.servings)
      };

      if (id) {
        await recipeService.updateRecipe(id, recipeData);
        toast.success('Recipe updated successfully!');
      } else {
        await recipeService.createRecipe(recipeData);
        toast.success('Recipe created successfully!');
      }
      
      navigate('/my-recipes');
    } catch (error) {
      const message = error.response?.data?.message || 
                     error.response?.data?.errors?.[0]?.msg || 
                     'Failed to save recipe';
      toast.error(message);
    } finally {
      setIsLoading(false);
    }
  };

  if (initialLoading) {
    return <LoadingSpinner text="Loading recipe..." />;
  }

  return (
    <div className="max-w-4xl mx-auto">
      {/* Header */}
      <div className="flex items-center mb-8">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center space-x-2 text-gray-600 hover:text-gray-800 mr-4"
        >
          <ArrowLeft size={20} />
          <span>Back</span>
        </button>
        <h1 className="text-3xl font-bold text-gray-900">
          {id ? 'Edit Recipe' : 'Create New Recipe'}
        </h1>
      </div>

      <div className="bg-white rounded-lg shadow-md p-8">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
          {/* Basic Information */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Title */}
            <div className="md:col-span-2">
              <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-2">
                Recipe Title *
              </label>
              <input
                type="text"
                id="title"
                {...register('title', {
                  required: 'Recipe title is required',
                  maxLength: {
                    value: 100,
                    message: 'Title cannot exceed 100 characters'
                  }
                })}
                className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent ${
                  errors.title ? 'border-red-500' : 'border-gray-300'
                }`}
                placeholder="Delicious Chocolate Cake"
              />
              {errors.title && (
                <p className="mt-1 text-sm text-red-600">{errors.title.message}</p>
              )}
            </div>

            {/* Description */}
            <div className="md:col-span-2">
              <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-2">
                Description *
              </label>
              <textarea
                id="description"
                rows={3}
                {...register('description', {
                  required: 'Description is required',
                  maxLength: {
                    value: 500,
                    message: 'Description cannot exceed 500 characters'
                  }
                })}
                className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent ${
                  errors.description ? 'border-red-500' : 'border-gray-300'
                }`}
                placeholder="A rich and moist chocolate cake perfect for any occasion..."
              />
              {errors.description && (
                <p className="mt-1 text-sm text-red-600">{errors.description.message}</p>
              )}
            </div>

            {/* Times and Servings */}
            <div>
              <label htmlFor="prepTime" className="block text-sm font-medium text-gray-700 mb-2">
                Prep Time (minutes) *
              </label>
              <input
                type="number"
                id="prepTime"
                min="1"
                {...register('prepTime', {
                  required: 'Prep time is required',
                  min: { value: 1, message: 'Prep time must be at least 1 minute' }
                })}
                className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent ${
                  errors.prepTime ? 'border-red-500' : 'border-gray-300'
                }`}
                placeholder="30"
              />
              {errors.prepTime && (
                <p className="mt-1 text-sm text-red-600">{errors.prepTime.message}</p>
              )}
            </div>

            <div>
              <label htmlFor="cookingTime" className="block text-sm font-medium text-gray-700 mb-2">
                Cooking Time (minutes) *
              </label>
              <input
                type="number"
                id="cookingTime"
                min="1"
                {...register('cookingTime', {
                  required: 'Cooking time is required',
                  min: { value: 1, message: 'Cooking time must be at least 1 minute' }
                })}
                className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent ${
                  errors.cookingTime ? 'border-red-500' : 'border-gray-300'
                }`}
                placeholder="45"
              />
              {errors.cookingTime && (
                <p className="mt-1 text-sm text-red-600">{errors.cookingTime.message}</p>
              )}
            </div>

            <div>
              <label htmlFor="servings" className="block text-sm font-medium text-gray-700 mb-2">
                Servings *
              </label>
              <input
                type="number"
                id="servings"
                min="1"
                {...register('servings', {
                  required: 'Number of servings is required',
                  min: { value: 1, message: 'Servings must be at least 1' }
                })}
                className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent ${
                  errors.servings ? 'border-red-500' : 'border-gray-300'
                }`}
                placeholder="8"
              />
              {errors.servings && (
                <p className="mt-1 text-sm text-red-600">{errors.servings.message}</p>
              )}
            </div>

            <div>
              <label htmlFor="difficulty" className="block text-sm font-medium text-gray-700 mb-2">
                Difficulty *
              </label>
              <select
                id="difficulty"
                {...register('difficulty', { required: 'Difficulty is required' })}
                className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent ${
                  errors.difficulty ? 'border-red-500' : 'border-gray-300'
                }`}
              >
                <option value="Easy">Easy</option>
                <option value="Medium">Medium</option>
                <option value="Hard">Hard</option>
              </select>
              {errors.difficulty && (
                <p className="mt-1 text-sm text-red-600">{errors.difficulty.message}</p>
              )}
            </div>

            <div>
              <label htmlFor="category" className="block text-sm font-medium text-gray-700 mb-2">
                Category *
              </label>
              <select
                id="category"
                {...register('category', { required: 'Category is required' })}
                className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent ${
                  errors.category ? 'border-red-500' : 'border-gray-300'
                }`}
              >
                <option value="Breakfast">Breakfast</option>
                <option value="Lunch">Lunch</option>
                <option value="Dinner">Dinner</option>
                <option value="Dessert">Dessert</option>
                <option value="Snack">Snack</option>
                <option value="Appetizer">Appetizer</option>
                <option value="Beverage">Beverage</option>
              </select>
              {errors.category && (
                <p className="mt-1 text-sm text-red-600">{errors.category.message}</p>
              )}
            </div>

            <div>
              <label htmlFor="cuisine" className="block text-sm font-medium text-gray-700 mb-2">
                Cuisine *
              </label>
              <input
                type="text"
                id="cuisine"
                {...register('cuisine', { required: 'Cuisine is required' })}
                className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent ${
                  errors.cuisine ? 'border-red-500' : 'border-gray-300'
                }`}
                placeholder="Italian, Mexican, American..."
              />
              {errors.cuisine && (
                <p className="mt-1 text-sm text-red-600">{errors.cuisine.message}</p>
              )}
            </div>
          </div>

          {/* Ingredients */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Ingredients</h3>
              <button
                type="button"
                onClick={() => appendIngredient({ name: '', quantity: '', unit: '' })}
                className="flex items-center space-x-1 text-primary-600 hover:text-primary-700"
              >
                <Plus size={20} />
                <span>Add Ingredient</span>
              </button>
            </div>

            <div className="space-y-3">
              {ingredientFields.map((field, index) => (
                <div key={field.id} className="flex gap-3 items-start">
                  <div className="flex-1">
                    <input
                      type="text"
                      {...register(`ingredients.${index}.name`, {
                        required: 'Ingredient name is required'
                      })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      placeholder="Ingredient name"
                    />
                  </div>
                  <div className="w-24">
                    <input
                      type="text"
                      {...register(`ingredients.${index}.quantity`, {
                        required: 'Quantity is required'
                      })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      placeholder="1"
                    />
                  </div>
                  <div className="w-24">
                    <input
                      type="text"
                      {...register(`ingredients.${index}.unit`, {
                        required: 'Unit is required'
                      })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      placeholder="cup"
                    />
                  </div>
                  {ingredientFields.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeIngredient(index)}
                      className="text-red-600 hover:text-red-700 p-2"
                    >
                      <Minus size={20} />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Instructions */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Instructions</h3>
              <button
                type="button"
                onClick={() => appendInstruction({ step: instructionFields.length + 1, description: '' })}
                className="flex items-center space-x-1 text-primary-600 hover:text-primary-700"
              >
                <Plus size={20} />
                <span>Add Step</span>
              </button>
            </div>

            <div className="space-y-3">
              {instructionFields.map((field, index) => (
                <div key={field.id} className="flex gap-3 items-start">
                  <div className="w-12 mt-2">
                    <span className="flex items-center justify-center w-8 h-8 bg-primary-100 text-primary-600 rounded-full text-sm font-semibold">
                      {index + 1}
                    </span>
                  </div>
                  <div className="flex-1">
                    <textarea
                      rows={3}
                      {...register(`instructions.${index}.description`, {
                        required: 'Instruction description is required'
                      })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      placeholder="Describe this step..."
                    />
                  </div>
                  {instructionFields.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeInstruction(index)}
                      className="text-red-600 hover:text-red-700 p-2 mt-2"
                    >
                      <Minus size={20} />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Additional Info */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="image" className="block text-sm font-medium text-gray-700 mb-2">
                Image URL
              </label>
              <input
                type="url"
                id="image"
                {...register('image')}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                placeholder="https://example.com/image.jpg"
              />
            </div>

            <div>
              <label htmlFor="tags" className="block text-sm font-medium text-gray-700 mb-2">
                Tags (comma separated)
              </label>
              <input
                type="text"
                id="tags"
                {...register('tags')}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                placeholder="chocolate, dessert, party"
              />
            </div>
          </div>

          {/* Submit Button */}
          <div className="flex justify-end space-x-4">
            <button
              type="button"
              onClick={() => navigate(-1)}
              className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isLoading}
              className="px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? 'Saving...' : (id ? 'Update Recipe' : 'Create Recipe')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateRecipe;