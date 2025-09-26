import { config } from 'dotenv';
config();

import '@/ai/flows/generate-fusion-recipe-idea.ts';
import '@/ai/flows/refine-generated-recipe.ts';
import '@/ai/flows/generate-detailed-recipe.ts';