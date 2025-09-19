'use server';
/**
 * @fileOverview This file defines a Genkit flow for AI case analysis for officials.
 *
 * - analyzeCase - A function that analyzes case details and suggests out-of-court resolutions.
 * - AnalyzeCaseInput - The input type for the analyzeCase function.
 * - AnalyzeCaseOutput - The return type for the analyzeCase function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeCaseInputSchema = z.object({
  caseSummary: z.string().describe('A summary of the case.'),
  footages: z.string().describe('Footage related to the case. This should be a data URI that must include a MIME type and use Base64 encoding. Expected format: \'data:<mimetype>;base64,<encoded_data>\'.'),
  fir: z.string().describe('First Information Report related to the case. This should be a data URI that must include a MIME type and use Base64 encoding. Expected format: \'data:<mimetype>;base64,<encoded_data>\'.'),
  documents: z.string().describe('Other documents related to the case. This should be a data URI that must include a MIME type and use Base64 encoding. Expected format: \'data:<mimetype>;base64,<encoded_data>\'.'),
  files: z.string().describe('Any other files related to the case. This should be a data URI that must include a MIME type and use Base64 encoding. Expected format: \'data:<mimetype>;base64,<encoded_data>\'.'),
});
export type AnalyzeCaseInput = z.infer<typeof AnalyzeCaseInputSchema>;

const AnalyzeCaseOutputSchema = z.object({
  priority: z.enum(['High', 'Medium', 'Low']).describe('The priority of the case.'),
  outOfCourtResolutionSuggestions: z.array(z.string()).describe('Suggestions for out-of-court resolutions.'),
});
export type AnalyzeCaseOutput = z.infer<typeof AnalyzeCaseOutputSchema>;

export async function analyzeCase(input: AnalyzeCaseInput): Promise<AnalyzeCaseOutput> {
  return analyzeCaseFlow(input);
}

const analyzeCasePrompt = ai.definePrompt({
  name: 'analyzeCasePrompt',
  input: {schema: AnalyzeCaseInputSchema},
  output: {schema: AnalyzeCaseOutputSchema},
  prompt: `You are a legal AI assistant that analyzes case details and suggests out-of-court resolutions.

  Based on the following case information, determine the priority of the case (High, Medium, or Low) and suggest possible out-of-court resolutions.

  Case Summary: {{{caseSummary}}}
  Footages: {{media url=footages}}
  FIR: {{media url=fir}}
  Documents: {{media url=documents}}
  Files: {{media url=files}}`,
});

const analyzeCaseFlow = ai.defineFlow(
  {
    name: 'analyzeCaseFlow',
    inputSchema: AnalyzeCaseInputSchema,
    outputSchema: AnalyzeCaseOutputSchema,
  },
  async input => {
    const {output} = await analyzeCasePrompt(input);
    return output!;
  }
);
