'use client';

import { useState } from 'react';
import Image from 'next/image';
import { useToast } from '@/hooks/use-toast';
import { Recipe } from '@/lib/types';
import { RecipeForm } from '@/components/recipe-form';
import { RecipeDisplay } from '@/components/recipe-display';
import { RecipeRefinement } from '@/components/recipe-refinement';
import { Skeleton } from '@/components/ui/skeleton';
import { generateRecipeAction, refineRecipeAction } from './actions';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function Home() {
  const [recipe, setRecipe] = useState<Recipe | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isRefining, setIsRefining] = useState(false);
  const { toast } = useToast();

  const heroImage = PlaceHolderImages.find(p => p.id === 'hero');

  const handleGenerateRecipe = async (data: FormData) => {
    setIsLoading(true);
    setRecipe(null);
    const result = await generateRecipeAction(data);
    if (result.error) {
      toast({
        variant: 'destructive',
        title: 'Error Generating Recipe',
        description: result.error,
      });
    } else {
      setRecipe(result.recipe as Recipe);
    }
    setIsLoading(false);
  };
  
  const handleRefineRecipe = async (data: FormData) => {
    if (!recipe) return;
    setIsRefining(true);
    const result = await refineRecipeAction(recipe, data);
    if (result.error) {
      toast({
        variant: 'destructive',
        title: 'Error Refining Recipe',
        description: result.error,
      });
    } else {
      setRecipe(result.recipe as Recipe);
    }
    setIsRefining(false);
  };


  return (
    <main className="flex min-h-screen flex-col items-center">
      <div className="w-full">
        <div className="relative h-64 md:h-96 w-full">
          {heroImage && (
             <Image
              src={heroImage.imageUrl}
              alt={heroImage.description}
              fill
              className="object-cover"
              data-ai-hint={heroImage.imageHint}
              priority
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent" />
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
            <h1 className="font-headline text-4xl md:text-6xl font-bold tracking-tight text-foreground">
              Fusion Feast Generator
            </h1>
            <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
              Discover unique culinary creations by blending your favorite cuisines with the power of AI.
            </p>
          </div>
        </div>
      </div>
      
      <div className="w-full max-w-4xl p-4 md:p-8 -mt-16">
        <RecipeForm onGenerate={handleGenerateRecipe} isLoading={isLoading} />

        {isLoading && (
           <div className="mt-8 space-y-8">
            <Skeleton className="h-12 w-3/4 mx-auto" />
            <Skeleton className="h-24 w-full" />
            <div className="grid md:grid-cols-2 gap-8">
              <Skeleton className="h-64 w-full" />
              <Skeleton className="h-64 w-full" />
            </div>
           </div>
        )}

        {recipe && (
          <div className="mt-8 animate-in fade-in-50 duration-500">
            <RecipeDisplay recipe={recipe} isRefining={isRefining} />
            <RecipeRefinement onRefine={handleRefineRecipe} isLoading={isRefining} />
          </div>
        )}
      </div>

       <footer className="w-full py-6 px-4 md:px-8 mt-auto">
        <div className="text-center text-sm text-muted-foreground">
          Built with AI by Firebase Studio.
        </div>
      </footer>
    </main>
  );
}
