import type { ImagePlaceholder } from './placeholder-images';
import { PlaceHolderImages } from './placeholder-images';

const getImage = (id: string): ImagePlaceholder => {
    const image = PlaceHolderImages.find(img => img.id === id);
    if (!image) {
        // Fallback for safety, though in a real app you'd handle this better
        return {
            id: 'fallback',
            description: 'Fallback image',
            imageUrl: 'https://picsum.photos/seed/fallback/600/400',
            imageHint: 'food'
        };
    }
    return image;
}

export interface MenuItem {
    id: string;
    name: string;
    description: string;
    ingredients: string[];
    nutrition: {
        calories: number;
        protein: number;
        carbs: number;
        fat: number;
    };
    image: ImagePlaceholder;
    type: 'veg' | 'non-veg' | 'vegan';
}

export const menuItems: MenuItem[] = [
    {
        id: '1',
        name: 'Summer Pasta Salad',
        description: 'A refreshing and light pasta salad with a zesty lemon dressing, perfect for a sunny day.',
        ingredients: ['Fusilli Pasta', 'Cherry Tomatoes', 'Cucumber', 'Feta Cheese', 'Olives', 'Lemon Vinaigrette'],
        nutrition: {
            calories: 350,
            protein: 12,
            carbs: 45,
            fat: 15,
        },
        image: getImage('pasta-salad'),
        type: 'veg',
    },
    {
        id: '2',
        name: 'Homestyle Chicken Curry',
        description: 'Aromatic and flavorful chicken curry served with fluffy basmati rice.',
        ingredients: ['Chicken Breast', 'Onion', 'Tomato', 'Ginger-Garlic Paste', 'Spices', 'Basmati Rice'],
        nutrition: {
            calories: 450,
            protein: 30,
            carbs: 50,
            fat: 18,
        },
        image: getImage('chicken-curry'),
        type: 'non-veg',
    },
    {
        id: '3',
        name: 'Ultimate Veggie Burger',
        description: 'A satisfying plant-based burger with all the fixings, served with a side of sweet potato fries.',
        ingredients: ['Veggie Patty', 'Brioche Bun', 'Lettuce', 'Tomato', 'Vegan Mayo', 'Sweet Potato'],
        nutrition: {
            calories: 550,
            protein: 20,
            carbs: 60,
            fat: 25,
        },
        image: getImage('veggie-burger'),
        type: 'vegan',
    },
    {
        id: '4',
        name: 'Fresh Fruit Medley',
        description: 'A vibrant bowl of seasonal fruits to boost your energy.',
        ingredients: ['Strawberries', 'Blueberries', 'Kiwi', 'Mango', 'Mint'],
        nutrition: {
            calories: 150,
            protein: 2,
            carbs: 35,
            fat: 1,
        },
        image: getImage('fruit-bowl'),
        type: 'vegan',
    },
];
