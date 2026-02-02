// This is a server-side file.
'use server';

/**
 * @fileOverview Generates a celebration animation with confetti, hearts, and music.
 *
 * - generateCelebrationAnimation - A function that triggers the celebration animation.
 * - CelebrationAnimationInput - The input type for the generateCelebrationAnimation function.
 * - CelebrationAnimationOutput - The return type for the generateCelebrationAnimation function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CelebrationAnimationInputSchema = z.object({
  trigger: z
    .boolean()
    .describe('A boolean to trigger the celebration animation.'),
});
export type CelebrationAnimationInput = z.infer<
  typeof CelebrationAnimationInputSchema
>;

const CelebrationAnimationOutputSchema = z.object({
  animationData: z
    .string()
    .describe('Data for the confetti, hearts, and music animation.'),
});
export type CelebrationAnimationOutput = z.infer<
  typeof CelebrationAnimationOutputSchema
>;

export async function generateCelebrationAnimation(
  input: CelebrationAnimationInput
): Promise<CelebrationAnimationOutput> {
  return generateCelebrationAnimationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'celebrationAnimationPrompt',
  input: {schema: CelebrationAnimationInputSchema},
  output: {schema: CelebrationAnimationOutputSchema},
  prompt: `You are an expert in generating celebration animations.

  When triggered, create animation data with confetti, hearts, and music.

  Trigger: {{{trigger}}}

  Return the animation data as a JSON string.
  `,
});

const generateCelebrationAnimationFlow = ai.defineFlow(
  {
    name: 'generateCelebrationAnimationFlow',
    inputSchema: CelebrationAnimationInputSchema,
    outputSchema: CelebrationAnimationOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
