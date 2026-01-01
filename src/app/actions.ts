"use server";

import {
    getPersonalizedMealSuggestions,
    PersonalizedMealSuggestionsInput
} from "@/ai/flows/personalized-meal-suggestions";
import {
    optimizeMealPreparation,
    OptimizeMealPreparationInput
} from "@/ai/flows/optimize-meal-preparation";

export async function suggestMeals(input: PersonalizedMealSuggestionsInput) {
    try {
        const result = await getPersonalizedMealSuggestions(input);
        return result;
    } catch (error) {
        console.error("Error in suggestMeals action:", error);
        throw new Error("Failed to get meal suggestions.");
    }
}

export async function optimizeMeals(input: OptimizeMealPreparationInput) {
    try {
        const result = await optimizeMealPreparation(input);
        return result;
    } catch (error) {
        console.error("Error in optimizeMeals action:", error);
        throw new Error("Failed to optimize meal preparation.");
    }
}
