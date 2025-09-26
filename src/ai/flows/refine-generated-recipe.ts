// src/ai/flows/refine-generated-recipe.ts
'use server';

/**
 * @fileOverview Flow for refining a generated recipe based on user preferences.
 *
 * - refineGeneratedRecipe - A function that refines a generated recipe.
 * - RefineGeneratedRecipeInput - The input type for the refineGeneratedRecipe function.
 * - RefineGeneratedRecipeOutput - The return type for the refineGeneratedRecipe function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RefineGeneratedRecipeInputSchema = z.object({
  recipeName: z.string().describe('The name of the recipe.'),
  chefNote: z.string().describe('A short note from the chef explaining the recipe.'),
  ingredients: z.string().describe('A list of ingredients with quantities.'),
  instructions: z.string().describe('Step-by-step cooking instructions.'),
  prepTime: z.string().describe('Estimated preparation time.'),
  cookTime: z.string().describe('Estimated cooking time.'),
  flavorProfile: z
    .string()
    .describe(
      'A description of the flavor profile of the recipe (e.g., Smoky, Sweet, Spicy, Umami, Acidic).'
    ),
  aspectToRefine: z
    .string()
    .describe(
      'The specific aspect of the recipe to refine (e.g., ingredient quantities, cooking instructions, prep time).' 
    ),
  refinementPreferences: z
    .string()
    .describe(
      'The users specific refinement preferences, which must be incorporated into the aspect to refine.'
    ),
});
export type RefineGeneratedRecipeInput = z.infer<
  typeof RefineGeneratedRecipeInputSchema
>;

const RefineGeneratedRecipeOutputSchema = z.object({
  refinedRecipeName: z.string().describe('The refined name of the recipe.'),
  refinedChefNote: z
    .string()
    .describe('A short refined note from the chef explaining the recipe.'),
  refinedIngredients: z
    .string()
    .describe('A list of refined ingredients with quantities.'),
  refinedInstructions: z
    .string()
    .describe('Refined step-by-step cooking instructions.'),
  refinedPrepTime: z.string().describe('Refined estimated preparation time.'),
  refinedCookTime: z.string().describe('Refined estimated cooking time.'),
  refinedFlavorProfile: z
    .string()
    .describe(
      'A description of the refined flavor profile of the recipe (e.g., Smoky, Sweet, Spicy, Umami, Acidic)'
    ),
});
export type RefineGeneratedRecipeOutput = z.infer<
  typeof RefineGeneratedRecipeOutputSchema
>;

export async function refineGeneratedRecipe(
  input: RefineGeneratedRecipeInput
): Promise<RefineGeneratedRecipeOutput> {
  return refineGeneratedRecipeFlow(input);
}

const prompt = ai.definePrompt({
  name: 'refineGeneratedRecipePrompt',
  input: {schema: RefineGeneratedRecipeInputSchema},
  output: {schema: RefineGeneratedRecipeOutputSchema},
  prompt: `You are a world-class chef, expert at refining recipes based on user feedback.

  Here is the existing recipe:
  Recipe Name: {{{recipeName}}}
  Chef's Note: {{{chefNote}}}
  Ingredients: {{{ingredients}}}
  Instructions: {{{instructions}}}
  Prep Time: {{{prepTime}}}
  Cook Time: {{{cookTime}}}
  Flavor Profile: {{{flavorProfile}}}

The user wants to refine the following aspect of the recipe:
{{{aspectToRefine}}}

Taking into account the following refinement preferences:
{{{refinementPreferences}}}

Generate a refined version of the recipe that addresses the user's feedback and preferences.

Refined Recipe Name:
Refined Chef's Note:
Refined Ingredients:
Refined Instructions:
Refined Prep Time:
Refined Cook Time:
Refined Flavor Profile:`,
});

const refineGeneratedRecipeFlow = ai.defineFlow(
  {
    name: 'refineGeneratedRecipeFlow',
    inputSchema: RefineGeneratedRecipeInputSchema,
    outputSchema: RefineGeneratedRecipeOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
