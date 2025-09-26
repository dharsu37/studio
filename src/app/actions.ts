'use server';

import { z } from 'zod';
import {
  generateFusionRecipeIdea,
  GenerateFusionRecipeIdeaInput,
} from '@/ai/flows/generate-fusion-recipe-idea';
import {
  refineGeneratedRecipe,
  RefineGeneratedRecipeInput,
} from '@/ai/flows/refine-generated-recipe';
import { Recipe } from '@/lib/types';

const generateSchema = z.object({
  cuisine1: z.string().min(2, { message: 'Cuisine 1 is required.' }),
  cuisine2: z.string().min(2, { message: 'Cuisine 2 is required.' }),
  protein: z.string().min(2, { message: 'Protein is required.' }),
  goal: z.string().min(10, { message: 'Goal must be at least 10 characters.' }),
});

export async function generateRecipeAction(formData: FormData) {
  const data = Object.fromEntries(formData);
  const validatedFields = generateSchema.safeParse(data);

  if (!validatedFields.success) {
    return {
      error: validatedFields.error.flatten().fieldErrors,
    };
  }

  const input: GenerateFusionRecipeIdeaInput = {
    ...validatedFields.data,
    outputFormat: "Generate a recipe for a dish named 'Smoked Shoyu Pork Belly Steaks'. Include a short 'Chef's Note' at the beginning that explains how the two culinary styles are balanced.",
  };

  try {
    const recipe = await generateFusionRecipeIdea(input);
    return { recipe };
  } catch (e: any) {
    console.error(e);
    return { error: e.message || 'An unknown error occurred.' };
  }
}

const refineSchema = z.object({
  aspectToRefine: z.string(),
  refinementPreferences: z.string().min(5, { message: 'Please describe your refinement preference.' }),
});


export async function refineRecipeAction(currentRecipe: Recipe, formData: FormData) {
  const data = Object.fromEntries(formData);
  const validatedFields = refineSchema.safeParse(data);

  if (!validatedFields.success) {
     return {
      error: validatedFields.error.flatten().fieldErrors,
    };
  }
  
  const input: RefineGeneratedRecipeInput = {
      recipeName: currentRecipe.recipeName,
      chefNote: currentRecipe.chefNote,
      ingredients: currentRecipe.ingredientList,
      instructions: currentRecipe.instructions,
      prepTime: currentRecipe.prepTime,
      cookTime: currentRecipe.cookTime,
      flavorProfile: currentRecipe.flavorProfileDescription,
      aspectToRefine: validatedFields.data.aspectToRefine,
      refinementPreferences: validatedFields.data.refinementPreferences,
  };

  try {
    const refinedResult = await refineGeneratedRecipe(input);
    const newRecipe: Recipe = {
        recipeName: refinedResult.refinedRecipeName,
        chefNote: refinedResult.refinedChefNote,
        ingredientList: refinedResult.refinedIngredients,
        instructions: refinedResult.refinedInstructions,
        prepTime: refinedResult.refinedPrepTime,
        cookTime: refinedResult.refinedCookTime,
        servingInstructions: currentRecipe.servingInstructions, // This field is not in the refinement output
        flavorProfileDescription: refinedResult.refinedFlavorProfile,
    };
    return { recipe: newRecipe };
  } catch (e: any) {
    console.error(e);
    return { error: e.message || 'An unknown error occurred.' };
  }
}
