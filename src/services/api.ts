import { RESTAURANTS, DISHES } from '../data/mockData';
import { Restaurant, Dish, RecommendationRequest, RecommendationMatch } from '../types';

const API_BASE = import.meta.env.VITE_API_URL || '/api';

export async function fetchRestaurants(filters?: { search?: string; cuisine?: string; featured?: boolean }) {
  try {
    const params = new URLSearchParams();
    if (filters?.search) params.append('search', filters.search);
    if (filters?.cuisine) params.append('cuisine', filters.cuisine);
    if (filters?.featured) params.append('featured', 'true');

    const res = await fetch(`${API_BASE}/restaurants?${params.toString()}`);
    if (!res.ok) throw new Error('Network error');
    const json = await res.json();
    return json.data as Restaurant[];
  } catch (err) {
    // Fallback to local dataset
    let list = [...RESTAURANTS];
    if (filters?.search) {
      const q = filters.search.toLowerCase();
      list = list.filter(r => r.name.toLowerCase().includes(q) || r.cuisine.some(c => c.toLowerCase().includes(q)));
    }
    if (filters?.cuisine) {
      list = list.filter(r => r.cuisine.includes(filters.cuisine!));
    }
    if (filters?.featured) {
      list = list.filter(r => r.featured);
    }
    return list;
  }
}

export async function fetchRestaurantById(idOrSlug: string) {
  try {
    const res = await fetch(`${API_BASE}/restaurants/${idOrSlug}`);
    if (!res.ok) throw new Error('Not found');
    const json = await res.json();
    return json.data as Restaurant & { dishes: Dish[] };
  } catch (err) {
    const found = RESTAURANTS.find(r => r.id === idOrSlug || r.slug === idOrSlug) || RESTAURANTS[0];
    const rDishes = DISHES.filter(d => d.restaurantId === found.id);
    return { ...found, dishes: rDishes };
  }
}

export async function fetchDishes(filters?: { craving?: string; search?: string; trending?: boolean }) {
  try {
    const params = new URLSearchParams();
    if (filters?.craving) params.append('craving', filters.craving);
    if (filters?.search) params.append('search', filters.search);
    if (filters?.trending) params.append('trending', 'true');

    const res = await fetch(`${API_BASE}/dishes?${params.toString()}`);
    if (!res.ok) throw new Error('Network error');
    const json = await res.json();
    return json.data as Dish[];
  } catch (err) {
    let list = [...DISHES];
    if (filters?.search) {
      const q = filters.search.toLowerCase();
      list = list.filter(d => d.name.toLowerCase().includes(q) || d.cuisine.toLowerCase().includes(q));
    }
    if (filters?.craving) {
      const crv = filters.craving.toLowerCase();
      list = list.filter(d => d.cravingTags.some(t => t.toLowerCase() === crv));
    }
    if (filters?.trending) {
      list = list.filter(d => d.trending);
    }
    return list;
  }
}

export async function fetchSmartRecommendations(req: RecommendationRequest): Promise<RecommendationMatch[]> {
  try {
    const res = await fetch(`${API_BASE}/recommendations`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(req),
    });
    if (!res.ok) throw new Error('Recommendation error');
    const json = await res.json();
    return json.data as RecommendationMatch[];
  } catch (err) {
    // Client-side fallback computation
    const moodMap: Record<string, string> = {
      'Comforting': 'Comfort Food',
      'Adventurous': 'Spicy',
      'Light': 'Healthy',
      'Indulgent': 'Cheesy',
      'Spicy': 'Spicy',
      'Refreshing': 'Healthy',
    };

    const targetTag = moodMap[req.mood] || 'Comfort Food';

    return DISHES.map(dish => {
      let score = 78;
      if (dish.cravingTags.includes(targetTag)) score += 12;
      if (req.cuisine && req.cuisine !== 'All' && dish.cuisine.toLowerCase().includes(req.cuisine.toLowerCase())) score += 8;
      if (req.diet === 'Vegetarian' && dish.isVegetarian) score += 4;
      score = Math.min(score, 97);

      return {
        dish,
        matchScore: score,
        matchReason: `Recommended because you chose: ${req.mood || 'Comforting'} + ${dish.cuisine} + ${req.diet || 'No Preference'}`,
      };
    })
    .sort((a, b) => b.matchScore - a.matchScore)
    .slice(0, 5);
  }
}
