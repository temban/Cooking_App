export interface Recipe {
  id: string;
  title: string;
  time: string;
  difficulty: string;
  image: string;
  category: string;
  gridType: '4x20' | '3x20' | '1x25';
}

export interface Appliance {
  name: string;
  icon: string;
}

// Generate recipes for multiple rows
const generateRecipes = (count: number, category: string, gridType: '4x20' | '3x20' | '1x25') => {
  const recipes = [];
  const images = [
    'https://images.unsplash.com/photo-1563379926898-05f4575a45d8?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1541519227354-08fa5d50c44d?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1490474418585-ba9bad8fd0ea?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1572695157366-5e585ab2b69f?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1589606660146-68e213008028?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1519138883566-6315df83b424?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1551504731-0e7f0e13ab5a?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=400&h=300&fit=crop',
  ];

  for (let i = 1; i <= count; i++) {
    recipes.push({
      id: `${category}-${i}`,
      title: `${category} Recipe ${i}`,
      time: `${Math.floor(Math.random() * 60) + 10} mins`,
      difficulty: ['Easy', 'Medium', 'Hard'][Math.floor(Math.random() * 3)],
      image: images[Math.floor(Math.random() * images.length)],
      category: category,
      gridType: gridType,
    });
  }
  return recipes;
};

export const mockRecipes = {
  // 4x20 grid - 80 recipes total (4 rows × 20 cards)
  popular: generateRecipes(80, 'Popular', '4x20'),
  
  // 3x20 grid - 60 recipes total (3 rows × 20 cards)
  latest: generateRecipes(60, 'Latest', '3x20'),
  
  // 1x25 grid - 25 recipes total (1 row × 25 cards)
  featured: generateRecipes(25, 'Featured', '1x25'),
};

export const userRecipes = {
  // 4x20 grid for appetizers - 80 recipes total
  appetizers: generateRecipes(80, 'Appetizer', '4x20'),
  
  // 3x20 grid for main courses - 60 recipes total
  mainCourses: generateRecipes(60, 'Main Course', '3x20'),
  
  // 1x25 grid for desserts - 25 recipes total
  desserts: generateRecipes(25, 'Dessert', '1x25'),
};

export const dietaryOptions = {
  focus: ['All', 'Fitness', 'More Veggies', 'Less Sugar'],
  preferences: ['All', 'Vegetarian', 'Vegan', 'Chicken'],
  restrictions: ['Lactose', 'Gluten', 'Fish Allergy'],
  appliances: [
    { name: 'Thermomix', icon: 'blender-outline' },
    { name: 'Toaster', icon: 'hardware-chip-outline' },
    { name: 'Pots', icon: 'flask-outline' },
    { name: 'Fridge', icon: 'snow-outline' },
    { name: 'Oven', icon: 'flame-outline' },
    { name: 'Blender', icon: 'nutrition-outline' }
  ]
};