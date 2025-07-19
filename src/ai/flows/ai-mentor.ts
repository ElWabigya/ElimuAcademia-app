// src/ai/flows/ai-mentor.ts
'use server';
/**
 * @fileOverview A personalized educational support AI agent.
 *
 * - aiMentor - A function that handles the educational support process.
 * - AiMentorInput - The input type for the aiMentor function.
 * - AiMentorOutput - The return type for the aiMentor function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AiMentorInputSchema = z.object({
  topic: z.string().describe('The topic the student needs help with.'),
  studentContext: z
    .string()
    .optional()
    .describe('Optional context about the student and their learning needs.'),
  congoContext: z.string().optional().describe('The Congolese context to be used in examples.'),
});
export type AiMentorInput = z.infer<typeof AiMentorInputSchema>;

const AiMentorOutputSchema = z.object({
  explanation: z.string().describe('The explanation of the topic.'),
});
export type AiMentorOutput = z.infer<typeof AiMentorOutputSchema>;

export async function aiMentor(input: AiMentorInput): Promise<AiMentorOutput> {
  return aiMentorFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiMentorPrompt',
  input: {schema: AiMentorInputSchema},
  output: {schema: AiMentorOutputSchema},
  prompt: `You are an expert tutor specializing in explaining complex topics to students in the Congo.

  You will use the student context, if provided, to tailor your explanation to the student's needs.

  You will use the Congolese context, if provided, to provide examples that are relevant to the student's life.

  Explain the following topic:
  Topic: {{{topic}}}

  Student Context: {{{studentContext}}}

  Congolese Context: {{{congoContext}}}
  `,
});

const aiMentorFlow = ai.defineFlow(
  {
    name: 'aiMentorFlow',
    inputSchema: AiMentorInputSchema,
    outputSchema: AiMentorOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
