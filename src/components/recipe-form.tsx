'use client';

import { useFormStatus } from 'react-dom';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';

import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Sparkles } from 'lucide-react';

const formSchema = z.object({
  cuisine1: z.string().min(2, { message: 'Cuisine is required.' }),
  cuisine2: z.string().min(2, { message: 'Cuisine is required.' }),
  protein: z.string().min(2, { message: 'Protein is required.' }),
  goal: z.string().min(10, { message: 'Goal must be at least 10 characters.' }),
});

type RecipeFormProps = {
  onGenerate: (data: FormData) => Promise<void>;
  isLoading: boolean;
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} size="lg" className="w-full">
      {pending ? 'Generating...' : 'Generate Recipe'}
      <Sparkles className="ml-2 h-5 w-5" />
    </Button>
  );
}

export function RecipeForm({ onGenerate, isLoading }: RecipeFormProps) {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      cuisine1: 'Japanese',
      cuisine2: 'Southern BBQ',
      protein: 'Pork Belly',
      goal: 'A main dish that balances the smokiness of BBQ with the umami and acidity of Japanese cuisine.',
    },
  });

  return (
    <Card className="shadow-lg border-2 border-primary/20 backdrop-blur-sm bg-card/80">
      <CardHeader>
        <CardTitle className="font-headline text-2xl">Create Your Fusion Feast</CardTitle>
        <CardDescription>
          Combine two cuisines and let our AI chef design a unique recipe for you.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form action={onGenerate} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <FormField
                control={form.control}
                name="cuisine1"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Cuisine 1</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., Italian" {...field} disabled={isLoading} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="cuisine2"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Cuisine 2</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., Mexican" {...field} disabled={isLoading} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <FormField
              control={form.control}
              name="protein"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Main Protein</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., Chicken, Tofu, Salmon" {...field} disabled={isLoading} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="goal"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Flavor &amp; Meal Goal</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Describe the desired flavor profile and type of meal..."
                      className="resize-none"
                      {...field}
                      disabled={isLoading}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <SubmitButton />
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
