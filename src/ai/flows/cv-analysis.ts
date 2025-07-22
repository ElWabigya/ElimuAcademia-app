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
import { jobs } from '@/lib/data';

const getAvailableJobs = ai.defineTool(
    {
        name: 'getAvailableJobs',
        description: 'Returns a list of available jobs to help contextualize CV feedback.',
        inputSchema: z.void(),
        outputSchema: z.array(z.object({
            title: z.string(),
            company: z.string(),
            location: z.string(),
            description: z.string(),
            skills: z.array(z.string()),
        })),
    },
    async () => {
        return jobs.map(({ id, ...rest }) => rest);
    }
);


const AnalyzeCvInputSchema = z.object({
  cvDataUri: z
    .string()
    .describe(
      "A CV, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
    sector: z.string().describe("The sector of activity the user is interested in."),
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
  tools: [getAvailableJobs],
  prompt: `You are an expert career counselor specializing in the Congolese job market.

You will analyze the provided CV. Your primary goal is to provide actionable feedback tailored to the user's target sector: {{{sector}}}.

To make your feedback highly relevant, invoke the getAvailableJobs tool to get a list of current job openings. Analyze these job descriptions, paying close attention to the required skills and keywords for the specified sector.

Then, compare the user's CV with these job requirements. Provide specific, constructive feedback on how the user can improve their CV to better align with these opportunities. Your feedback should be structured and easy to understand.

CV for analysis: {{media url=cvDataUri}}`,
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
