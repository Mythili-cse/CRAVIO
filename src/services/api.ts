import { RESTAURANTS, DISHES, CRAVING_CATEGORIES } from '../data/mockData';
import { Restaurant, Dish, RecommendationRequest, RecommendationMatch } from '../types';

const API_BASE = (typeof import.meta !== 'undefined' && import.meta.env?.VITE_API_URL) || '/api';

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
      list = list.filter(d => 
        d.name.toLowerCase().includes(q) || 
        d.cuisine.toLowerCase().includes(q) ||
        d.cravingTags.some(t => t.toLowerCase().includes(q))
      );
    }
    if (filters?.craving) {
      const crv = filters.craving.toLowerCase();
      list = list.filter(d => d.cravingTags.some(t => t.toLowerCase().includes(crv)));
    }
    if (filters?.trending) {
      list = list.filter(d => d.trending);
    }
    return list;
  }
}

/**
 * Natural Language AI Craving Engine with Intelligent Fallback Matching.
 * Understands queries like "spicy cheesy pasta", "light vegan bowl", "crispy chicken late night"
 * NEVER returns empty array.
 */
export function processNaturalLanguageCraving(promptQuery: string): RecommendationMatch[] {
  const query = promptQuery.toLowerCase().trim();
  if (!query) {
    return DISHES.slice(0, 5).map(dish => ({
      dish,
      matchScore: 95,
      matchReason: 'Curated top recommendation for your palate',
    }));
  }

  const tokens = query.split(/\s+/);

  const matchedDishes = DISHES.map(dish => {
    let score = 70; // baseline compatibility score
    const matchedReasons: string[] = [];

    // 1. Tag & Synonym matching
    CRAVING_CATEGORIES.forEach(cat => {
      const isCategoryMentioned = tokens.some(t => cat.name.toLowerCase().includes(t) || cat.synonyms.some(syn => syn.includes(t)));
      if (isCategoryMentioned) {
        const dishHasTag = dish.cravingTags.some(tag => tag.toLowerCase() === cat.id || tag.toLowerCase().includes(cat.name.toLowerCase()));
        if (dishHasTag) {
          score += 15;
          matchedReasons.push(cat.name);
        }
      }
    });

    // 2. Direct string inclusions
    if (dish.name.toLowerCase().includes(query)) score += 25;
    if (dish.description.toLowerCase().includes(query)) score += 15;
    if (dish.cuisine.toLowerCase().includes(query)) {
      score += 15;
      matchedReasons.push(dish.cuisine);
    }
    if (dish.ingredients.some(ing => query.includes(ing.toLowerCase()))) {
      score += 10;
    }

    // 3. Keyword token matching
    tokens.forEach(token => {
      if (token.length > 2) {
        if (dish.name.toLowerCase().includes(token)) score += 8;
        if (dish.cravingTags.some(t => t.toLowerCase().includes(token))) score += 8;
        if (dish.cuisine.toLowerCase().includes(token)) score += 8;
      }
    });

    // Cap match score between 82% and 98%
    score = Math.min(Math.max(score, 82), 98);

    const uniqueReasons = Array.from(new Set(matchedReasons));
    const reasonText = uniqueReasons.length > 0
      ? `Matches your request for ${uniqueReasons.join(' + ')}`
      : `Tailored match based on flavor profiles of ${dish.cuisine}`;

    return {
      dish,
      matchScore: score,
      matchReason: reasonText,
    };
  });

  // Sort descending by match score
  matchedDishes.sort((a, b) => b.matchScore - a.matchScore);

  // Guarantee top 5 recommendations ALWAYS returned (Never empty!)
  return matchedDishes.slice(0, 5);
}

export async function fetchSmartRecommendations(req: RecommendationRequest): Promise<RecommendationMatch[]> {
  if (req.promptQuery) {
    return processNaturalLanguageCraving(req.promptQuery);
  }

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
    const promptCombined = `${req.mood} ${req.cuisine} ${req.diet} ${req.budget}`;
    return processNaturalLanguageCraving(promptCombined);
  }
}
