'use server';

/**
 * @fileOverview An AI agent for optimizing meal preparation quantities to minimize food waste.
 *
 * - optimizeMealPreparation - A function that handles the meal preparation optimization process.
 * - OptimizeMealPreparationInput - The input type for the optimizeMealPreparation function.
 * - OptimizeMealPreparationOutput - The return type for the optimizeMealPreparation function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const OptimizeMealPreparationInputSchema = z.object({
  historicalMealData: z
    .string()
    .describe(
      'Historical meal booking data, including date, meal type, and number of bookings.'
    ),
  currentMenu: z
    .string()
    .describe('The current menu, including meal types and ingredients.'),
  date: z.string().describe('The date for which to optimize meal preparation.'),
});
export type OptimizeMealPreparationInput = z.infer<
  typeof OptimizeMealPreparationInputSchema
>;

const OptimizeMealPreparationOutputSchema = z.object({
  optimizedQuantities: z
    .string()
    .describe(
      'The optimized quantities for each meal to prepare for the given date.'
    ),
  reasoning: z
    .string()
    .describe('The reasoning behind the optimized quantities.'),
});
export type OptimizeMealPreparationOutput = z.infer<
  typeof OptimizeMealPreparationOutputSchema
>;

export async function optimizeMealPreparation(
  input: OptimizeMealPreparationInput
): Promise<OptimizeMealPreparationOutput> {
  return optimizeMealPreparationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'optimizeMealPreparationPrompt',
  input: {schema: OptimizeMealPreparationInputSchema},
  output: {schema: OptimizeMealPreparationOutputSchema},
  prompt: `You are an expert canteen manager specializing in optimizing meal preparation quantities to minimize food waste.

You will analyze the historical meal booking data and the current menu to predict the optimal quantities of each meal to prepare for the given date.

Consider factors such as day of the week, weather, holidays, and special events.

Historical Meal Data: {{{historicalMealData}}}
Current Menu: {{{currentMenu}}}
Date: {{{date}}}

Provide the optimized quantities for each meal and the reasoning behind your predictions.

{{ zodFormatInstructions }}`,
});

const optimizeMealPreparationFlow = ai.defineFlow(
  {
    name: 'optimizeMealPreparationFlow',
    inputSchema: OptimizeMealPreparationInputSchema,
    outputSchema: OptimizeMealPreparationOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
