'use server';

/**
 * @fileOverview This file defines a Genkit flow for generating a detailed recipe based on a recipe idea.
 *
 * - generateDetailedRecipe - A function that takes a recipe idea and returns a detailed recipe.
 * - GenerateDetailedRecipeInput - The input type for the generateDetailedRecipe function.
 * - GenerateDetailedRecipeOutput - The return type for the generateDetailedRecipe function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateDetailedRecipeInputSchema = z.object({
  recipeIdea: z
    .string()
    .describe(
      'A brief idea for a fusion recipe, including cuisines, protein, and flavor profiles.'
    ),
});
export type GenerateDetailedRecipeInput = z.infer<
  typeof GenerateDetailedRecipeInputSchema
>;

const GenerateDetailedRecipeOutputSchema = z.object({
  recipeName: z.string().describe('The name of the generated recipe.'),
  chefNote: z.string().describe('A short note from the chef explaining the recipe.'),
  ingredients: z
    .array(z.string())
    .describe('List of ingredients with quantities.'),
  instructions: z.array(z.string()).describe('Step-by-step cooking instructions.'),
  prepTime: z.string().describe('Estimated preparation time (e.g., 15 minutes).'),
  cookTime: z.string().describe('Estimated cooking time (e.g., 45 minutes).'),
  flavorProfile: z
    .array(z.string())
    .describe('Flavor profile of the recipe (e.g., Smoky, Sweet, Umami).'),
});
export type GenerateDetailedRecipeOutput = z.infer<
  typeof GenerateDetailedRecipeOutputSchema
>;

export async function generateDetailedRecipe(
  input: GenerateDetailedRecipeInput
): Promise<GenerateDetailedRecipeOutput> {
  return generateDetailedRecipeFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateDetailedRecipePrompt',
  input: {schema: GenerateDetailedRecipeInputSchema},
  output: {schema: GenerateDetailedRecipeOutputSchema},
  prompt: `You are a world-class chef specializing in fusion cuisine. Given the following recipe idea, generate a detailed recipe, including a list of ingredients with quantities, step-by-step cooking instructions, preparation time, and cook time. Also, include a chef's note at the beginning that explains how the two culinary styles are balanced.

Recipe Idea: {{{recipeIdea}}}

Output Format:
{
  "recipeName": "Recipe Name",
  "chefNote": "A short note from the chef explaining the recipe.",
  "ingredients": ["Ingredient 1 with quantity", "Ingredient 2 with quantity", ...],
  "instructions": ["Step-by-step instruction 1", "Step-by-step instruction 2", ...],
  "prepTime": "Estimated preparation time (e.g., 15 minutes)",
  "cookTime": "Estimated cooking time (e.g., 45 minutes)",
  "flavorProfile": ["Smoky", "Sweet", "Umami", ...]
}

Ensure the recipe is well-balanced and highlights the unique aspects of the fused cuisines.
`, // added a more descriptive and constraining prompt
});

const generateDetailedRecipeFlow = ai.defineFlow(
  {
    name: 'generateDetailedRecipeFlow',
    inputSchema: GenerateDetailedRecipeInputSchema,
    outputSchema: GenerateDetailedRecipeOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
