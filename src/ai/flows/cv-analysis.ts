'use server';

/**
 * @fileOverview CV Analysis AI agent.
 *
 * - analyzeCv - A function that handles the CV analysis process.
 * - AnalyzeCvInput - The input type for the analyzeCv function.
 * - AnalyzeCvOutput - The return type for the analyzeCv function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeCvInputSchema = z.object({
  cvDataUri: z
    .string()
    .describe(
      "A CV, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type AnalyzeCvInput = z.infer<typeof AnalyzeCvInputSchema>;

const AnalyzeCvOutputSchema = z.object({
  feedback: z.string().describe('Actionable feedback on the CV tailored to the Congolese job market.'),
});
export type AnalyzeCvOutput = z.infer<typeof AnalyzeCvOutputSchema>;

export async function analyzeCv(input: AnalyzeCvInput): Promise<AnalyzeCvOutput> {
  return analyzeCvFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeCvPrompt',
  input: {schema: AnalyzeCvInputSchema},
  output: {schema: AnalyzeCvOutputSchema},
  prompt: `You are an expert career counselor specializing in the Congolese job market.

You will analyze the CV provided and provide actionable feedback tailored to the Congolese job market.

CV: {{media url=cvDataUri}}`,
});

const analyzeCvFlow = ai.defineFlow(
  {
    name: 'analyzeCvFlow',
    inputSchema: AnalyzeCvInputSchema,
    outputSchema: AnalyzeCvOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
