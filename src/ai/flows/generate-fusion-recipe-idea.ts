'use server';
/**
 * @fileOverview AI agent that generates unique fusion recipe ideas.
 *
 * - generateFusionRecipeIdea - A function that generates fusion recipe ideas.
 * - GenerateFusionRecipeIdeaInput - The input type for the generateFusionRecipeIdea function.
 * - GenerateFusionRecipeIdeaOutput - The return type for the generateFusionRecipeIdea function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateFusionRecipeIdeaInputSchema = z.object({
  cuisine1: z.string().describe('The first cuisine to fuse.'),
  cuisine2: z.string().describe('The second cuisine to fuse.'),
  protein: z.string().describe('The main protein for the dish.'),
  flavorProfile: z
    .string()
    .describe(
      'Desired flavor profile, e.g., balance smokiness with umami and acidity.'
    ),
  goal: z.string().describe('The goal of the meal, e.g. a unique main dish.'),
  outputFormat: z
    .string()
    .describe(
      'The desired output format, e.g., recipe name and chef’s note explanation.'
    ),
});
export type GenerateFusionRecipeIdeaInput = z.infer<
  typeof GenerateFusionRecipeIdeaInputSchema
>;

const GenerateFusionRecipeIdeaOutputSchema = z.object({
  recipeName: z.string().describe('The name of the generated fusion recipe.'),
  chefNote: z
    .string()
    .describe(
      'A chef’s note explaining the balance of the two culinary styles.'
    ),
  ingredientList: z
    .string()
    .describe('A detailed list of ingredients with quantities.'),
  instructions: z
    .string()
    .describe('Step-by-step cooking instructions.'),
  prepTime: z.string().describe('Estimated preparation time.'),
  cookTime: z.string().describe('Estimated cooking time.'),
  servingInstructions: z
    .string()
    .describe('Suggested serving instructions.'),
  flavorProfileDescription: z
    .string()
    .describe(
      'Description of the flavor profile, including categories like Smoky, Sweet, Spicy, Umami, and Acidic.'
    ),
});
export type GenerateFusionRecipeIdeaOutput = z.infer<
  typeof GenerateFusionRecipeIdeaOutputSchema
>;

export async function generateFusionRecipeIdea(
  input: GenerateFusionRecipeIdeaInput
): Promise<GenerateFusionRecipeIdeaOutput> {
  return generateFusionRecipeIdeaFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateFusionRecipeIdeaPrompt',
  input: {schema: GenerateFusionRecipeIdeaInputSchema},
  output: {schema: GenerateFusionRecipeIdeaOutputSchema},
  prompt: `I want to create a meal that is a fusion of {{{cuisine1}}} and {{{cuisine2}}} flavors. The main protein must be {{{protein}}}.

The Goal: {{{goal}}}

Output Format:
{{{outputFormat}}}

Generate a recipe for a dish, including ingredient list, instructions, prep time, cook time, serving instructions and a description of the flavor profile.

Recipe Name:

Chef's Note:

Ingredient List:

Instructions:

Prep Time:

Cook Time:

Serving Instructions:

Flavor Profile Description:`,
});

const generateFusionRecipeIdeaFlow = ai.defineFlow(
  {
    name: 'generateFusionRecipeIdeaFlow',
    inputSchema: GenerateFusionRecipeIdeaInputSchema,
    outputSchema: GenerateFusionRecipeIdeaOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
