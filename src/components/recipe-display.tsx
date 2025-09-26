import { Recipe } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Icons } from '@/components/icons';

interface RecipeDisplayProps {
  recipe: Recipe;
  isRefining: boolean;
}

const SectionCard = ({ icon, title, children }: { icon: React.ReactNode, title: string, children: React.ReactNode }) => (
  <Card className="overflow-hidden">
    <CardHeader className="flex flex-row items-center gap-4 bg-muted/50">
      {icon}
      <CardTitle className="text-xl font-headline">{title}</CardTitle>
    </CardHeader>
    <CardContent className="p-6 text-base">
      {children}
    </CardContent>
  </Card>
);


export const RecipeDisplay = ({ recipe, isRefining }: RecipeDisplayProps) => {

  const parseToList = (text: string) => {
    return text.split('\n').map(item => item.trim().replace(/^- /,'')).filter(item => item);
  }

  const ingredients = parseToList(recipe.ingredientList);
  const instructions = parseToList(recipe.instructions);

  return (
    <div className={`space-y-8 transition-opacity duration-300 ${isRefining ? 'opacity-50' : 'opacity-100'}`}>
      <header className="text-center">
        <h2 className="font-headline text-4xl md:text-5xl font-bold text-primary">
          {recipe.recipeName}
        </h2>
        <Card className="mt-6 max-w-3xl mx-auto bg-primary/5 border-primary/20 shadow-sm">
          <CardHeader>
            <CardTitle className="flex items-center gap-3 text-lg font-semibold text-primary/90">
                <Icons.ChefHat className="w-6 h-6" />
                Chef's Note
            </CardTitle>
          </CardHeader>
          <CardContent>
            <blockquote className="text-lg text-foreground/80 italic">
              {recipe.chefNote}
            </blockquote>
          </CardContent>
        </Card>
      </header>
      
      <div className="flex flex-wrap justify-center gap-4 text-center">
        <div className="flex items-center gap-2 rounded-full bg-secondary px-4 py-2 text-sm font-medium text-secondary-foreground">
          <Icons.Clock className="w-5 h-5" />
          <strong>Prep time:</strong> {recipe.prepTime}
        </div>
        <div className="flex items-center gap-2 rounded-full bg-secondary px-4 py-2 text-sm font-medium text-secondary-foreground">
          <Icons.Flame className="w-5 h-5" />
          <strong>Cook time:</strong> {recipe.cookTime}
        </div>
      </div>

      <Separator />

      <div className="grid md:grid-cols-5 gap-8">
        <div className="md:col-span-2 space-y-8">
            <SectionCard icon={<Icons.BookOpen className="w-6 h-6 text-accent" />} title="Ingredients">
              <ul className="space-y-2 list-disc list-inside">
                {ingredients.map((item, index) => <li key={index}>{item}</li>)}
              </ul>
            </SectionCard>
            
            <SectionCard icon={<Icons.Sparkles className="w-6 h-6 text-accent" />} title="Flavor Profile">
              <p className="italic text-foreground/90">{recipe.flavorProfileDescription}</p>
            </SectionCard>
        </div>
        <div className="md:col-span-3 space-y-8">
            <SectionCard icon={<Icons.Utensils className="w-6 h-6 text-accent" />} title="Instructions">
                <ol className="space-y-4">
                  {instructions.map((step, index) => (
                    <li key={index} className="flex gap-4">
                      <div className="flex-shrink-0 flex items-center justify-center w-8 h-8 rounded-full bg-primary text-primary-foreground font-bold">{index + 1}</div>
                      <span className="flex-1 mt-1">{step}</span>
                    </li>
                  ))}
                </ol>
            </SectionCard>

            {recipe.servingInstructions && (
              <SectionCard icon={<Icons.ChefHat className="w-6 h-6 text-accent" />} title="Serving Instructions">
                <p>{recipe.servingInstructions}</p>
              </SectionCard>
            )}
        </div>
      </div>
    </div>
  );
};
