// src/ai/flows/ai-legal-advisor-citizen.ts
'use server';
/**
 * @fileOverview An AI legal advisor chatbot for citizens.
 *
 * - getLegalAdvice - A function that handles the legal advice process.
 * - GetLegalAdviceInput - The input type for the getLegalAdvice function.
 * - GetLegalAdviceOutput - The return type for the getLegalAdvice function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GetLegalAdviceInputSchema = z.object({
  query: z.string().describe('The legal question from the citizen.'),
});
export type GetLegalAdviceInput = z.infer<typeof GetLegalAdviceInputSchema>;

const GetLegalAdviceOutputSchema = z.object({
  advice: z.string().describe('The legal advice provided by the AI.'),
});
export type GetLegalAdviceOutput = z.infer<typeof GetLegalAdviceOutputSchema>;

export async function getLegalAdvice(input: GetLegalAdviceInput): Promise<GetLegalAdviceOutput> {
  return getLegalAdviceFlow(input);
}

const prompt = ai.definePrompt({
  name: 'getLegalAdvicePrompt',
  input: {schema: GetLegalAdviceInputSchema},
  output: {schema: GetLegalAdviceOutputSchema},
  prompt: `You are a helpful AI legal advisor chatbot for citizens.

  A citizen will ask a legal question, and you will provide legal advice.

  Question: {{{query}}}
  `,
});

const getLegalAdviceFlow = ai.defineFlow(
  {
    name: 'getLegalAdviceFlow',
    inputSchema: GetLegalAdviceInputSchema,
    outputSchema: GetLegalAdviceOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
