import {
  ChefHat,
  Flame,
  Clock,
  UtensilsCrossed,
  Sparkles,
  BookOpen,
  type LucideProps,
} from 'lucide-react';

export const Icons = {
  ChefHat: (props: LucideProps) => <ChefHat {...props} />,
  Flame: (props: LucideProps) => <Flame {...props} />,
  Clock: (props: LucideProps) => <Clock {...props} />,
  Utensils: (props: LucideProps) => <UtensilsCrossed {...props} />,
  Sparkles: (props: LucideProps) => <Sparkles {...props} />,
  BookOpen: (props: LucideProps) => <BookOpen {...props} />,
};
