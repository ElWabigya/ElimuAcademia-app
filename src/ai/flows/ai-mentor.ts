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
  schoolLevel: z.string().describe('The school level of the student (e.g., Primary, Secondary, University).'),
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

  Your explanation must be tailored to the student's school level: {{{schoolLevel}}}. 
  - For 'Primary', use very simple language, short sentences, and analogies a child can understand.
  - For 'Secondary', use clear and structured language, with slightly more technical terms where appropriate.
  - For 'University' or 'Professional', use a formal tone and precise, technical vocabulary.

  You will use the student context, if provided, to further tailor your explanation to the student's needs.
  For example, if the student is preparing for an exam, structure the answer to be easily memorable.

  You must use the Congolese context, if provided, to provide examples that are relevant to the student's life. If no specific context is given, use general examples from Congolese life (e.g., geography, culture, economy).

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
