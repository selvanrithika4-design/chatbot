'use server';

/**
 * @fileOverview An AI-powered tutor matching flow.
 *
 * - aiTutorMatch - A function that suggests tutors based on student learning styles and needs.
 * - AITutorMatchInput - The input type for the aiTutorMatch function.
 * - AITutorMatchOutput - The return type for the aiTutorMatch function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AITutorMatchInputSchema = z.object({
  learningStyle: z
    .string()
    .describe('The preferred learning style of the student.'),
  subject: z.string().describe('The subject the student needs help with.'),
  needs: z.string().describe('Specific needs or goals of the student.'),
});
export type AITutorMatchInput = z.infer<typeof AITutorMatchInputSchema>;

const AITutorMatchOutputSchema = z.object({
  tutorSuggestions: z
    .array(z.string())
    .describe('A list of tutor names or IDs that are a good match.'),
  reasoning: z
    .string()
    .describe(
      'Explanation of why these tutors are recommended based on the input.'
    ),
});
export type AITutorMatchOutput = z.infer<typeof AITutorMatchOutputSchema>;

export async function aiTutorMatch(input: AITutorMatchInput): Promise<AITutorMatchOutput> {
  return aiTutorMatchFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiTutorMatchPrompt',
  input: {schema: AITutorMatchInputSchema},
  output: {schema: AITutorMatchOutputSchema},
  prompt: `You are an AI tutor matching expert. Recommend a list of tutors based on the student's learning style, the subject they need help with, and their specific needs.

Learning Style: {{{learningStyle}}}
Subject: {{{subject}}}
Needs: {{{needs}}}

Provide a short explanation of why these tutors are a good match for the student.`,
});

const aiTutorMatchFlow = ai.defineFlow(
  {
    name: 'aiTutorMatchFlow',
    inputSchema: AITutorMatchInputSchema,
    outputSchema: AITutorMatchOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
