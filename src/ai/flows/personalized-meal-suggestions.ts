'use server';

/**
 * @fileOverview A personalized meal suggestion AI agent.
 *
 * - getPersonalizedMealSuggestions - A function that generates personalized meal suggestions.
 * - PersonalizedMealSuggestionsInput - The input type for the getPersonalizedMealSuggestions function.
 * - PersonalizedMealSuggestionsOutput - The return type for the getPersonalizedMealSuggestions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedMealSuggestionsInputSchema = z.object({
  dietaryPreferences: z
    .string()
    .describe(
      'The dietary preferences of the student, e.g., vegetarian, vegan, gluten-free, allergies.'
    ),
  pastChoices: z
    .string()
    .describe('The past meal choices of the student, e.g., liked meals, disliked meals.'),
});
export type PersonalizedMealSuggestionsInput = z.infer<
  typeof PersonalizedMealSuggestionsInputSchema
>;

const PersonalizedMealSuggestionsOutputSchema = z.object({
  suggestions: z
    .string()
    .describe('A list of personalized meal suggestions based on the input.'),
});
export type PersonalizedMealSuggestionsOutput = z.infer<
  typeof PersonalizedMealSuggestionsOutputSchema
>;

export async function getPersonalizedMealSuggestions(
  input: PersonalizedMealSuggestionsInput
): Promise<PersonalizedMealSuggestionsOutput> {
  return personalizedMealSuggestionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedMealSuggestionsPrompt',
  input: {schema: PersonalizedMealSuggestionsInputSchema},
  output: {schema: PersonalizedMealSuggestionsOutputSchema},
  prompt: `You are a meal suggestion expert. Given a student's dietary preferences and past choices, you will provide personalized meal suggestions.

Dietary Preferences: {{{dietaryPreferences}}}
Past Choices: {{{pastChoices}}}

Suggestions:`,
});

const personalizedMealSuggestionsFlow = ai.defineFlow(
  {
    name: 'personalizedMealSuggestionsFlow',
    inputSchema: PersonalizedMealSuggestionsInputSchema,
    outputSchema: PersonalizedMealSuggestionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
