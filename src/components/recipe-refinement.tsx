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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Wand2 } from 'lucide-react';

const formSchema = z.object({
    aspectToRefine: z.string({ required_error: 'Please select an aspect to refine.' }),
    refinementPreferences: z.string().min(5, { message: 'Please describe what you want to change.' }),
});

type RecipeRefinementProps = {
  onRefine: (data: FormData) => Promise<void>;
  isLoading: boolean;
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending}>
      {pending ? 'Refining...' : 'Refine Recipe'}
      <Wand2 className="ml-2 h-4 w-4" />
    </Button>
  );
}

export function RecipeRefinement({ onRefine, isLoading }: RecipeRefinementProps) {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
        refinementPreferences: '',
    },
  });

  return (
    <Card className="mt-12 bg-muted/30">
        <CardHeader>
            <CardTitle className="font-headline text-2xl flex items-center gap-3">
                <Wand2 className="w-6 h-6 text-primary" />
                Refine Your Recipe
            </CardTitle>
            <CardDescription>
                Not quite right? Tell the chef what you'd like to change.
            </CardDescription>
        </CardHeader>
        <CardContent>
            <Form {...form}>
            <form action={onRefine} className="space-y-6">
                <div className="grid md:grid-cols-3 gap-6">
                <FormField
                    control={form.control}
                    name="aspectToRefine"
                    render={({ field }) => (
                    <FormItem className="md:col-span-1">
                        <FormLabel>Aspect to Refine</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value} disabled={isLoading}>
                        <FormControl>
                            <SelectTrigger>
                            <SelectValue placeholder="Select an aspect" />
                            </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                            <SelectItem value="Ingredients">Ingredients</SelectItem>
                            <SelectItem value="Instructions">Instructions</SelectItem>
                            <SelectItem value="ChefNote">Chef's Note</SelectItem>
                            <SelectItem value="FlavorProfile">Flavor Profile</SelectItem>
                            <SelectItem value="Time">Prep/Cook Time</SelectItem>
                        </SelectContent>
                        </Select>
                        <FormMessage />
                    </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="refinementPreferences"
                    render={({ field }) => (
                    <FormItem className="md:col-span-2">
                        <FormLabel>Refinement Preferences</FormLabel>
                        <FormControl>
                        <Textarea
                            placeholder="e.g., 'Make it spicier', 'Use a different vegetable', 'Can I do this in an air fryer?'"
                            className="resize-none"
                            {...field}
                            disabled={isLoading}
                        />
                        </FormControl>
                        <FormMessage />
                    </FormItem>
                    )}
                />
                </div>
                <SubmitButton />
            </form>
            </Form>
        </CardContent>
    </Card>
  );
}
