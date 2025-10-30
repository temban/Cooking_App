import { Recipe, mockRecipes } from '@/data/mockData';

const API_BASE_URL = 'https://your-backend-url.com/api';

// Recipe API calls
export const recipeAPI = {
  getPopularRecipes: async (): Promise<Recipe[]> => {
    // TODO: Replace with actual API call
    // const response = await fetch(`${API_BASE_URL}/recipes/popular`);
    // return await response.json();
    return await new Promise(resolve => 
      setTimeout(() => resolve(mockRecipes.popular), 500)
    );
  },

  getLatestRecipes: async (): Promise<Recipe[]> => {
    // TODO: Replace with actual API call
    return await new Promise(resolve => 
      setTimeout(() => resolve(mockRecipes.latest), 500)
    );
  },

  searchRecipes: async (query: string, filters = {}) => {
    // TODO: Implement actual search API
    console.log('Searching recipes:', query, filters);
  },

  saveRecipe: async (recipeId: string) => {
    // TODO: Implement save recipe API
    console.log('Saving recipe:', recipeId);
  }
};

// User API calls
export const userAPI = {
  updatePreferences: async (preferences: any) => {
    // TODO: Implement preferences update API
    console.log('Updating preferences:', preferences);
    return await new Promise(resolve => 
      setTimeout(() => resolve({ success: true }), 500)
    );
  },

  getPantry: async () => {
    // TODO: Implement get pantry API
    return await new Promise(resolve => 
      setTimeout(() => resolve([]), 500)
    );
  },

  updatePantry: async (items: any[]) => {
    // TODO: Implement pantry update API
    console.log('Updating pantry:', items);
  }
};