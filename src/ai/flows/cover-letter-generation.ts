// src/ai/flows/cover-letter-generation.ts
'use server';

/**
 * @fileOverview Generates a customized cover letter based on a job description and the Congolese context.
 *
 * - generateCoverLetter - A function that generates a cover letter.
 * - CoverLetterInput - The input type for the generateCoverLetter function.
 * - CoverLetterOutput - The return type for the generateCoverLetter function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CoverLetterInputSchema = z.object({
  jobDescription: z
    .string()
    .describe('The full job description for the position.'),
  userSkills: z.array(z.string()).describe('List of skills possessed by the user.'),
  userName: z.string().describe('The name of the job seeker.'),
  companyName: z.string().describe('The name of the company.'),
});
export type CoverLetterInput = z.infer<typeof CoverLetterInputSchema>;

const CoverLetterOutputSchema = z.object({
  coverLetter: z.string().describe('The generated cover letter.'),
});
export type CoverLetterOutput = z.infer<typeof CoverLetterOutputSchema>;

export async function generateCoverLetter(input: CoverLetterInput): Promise<CoverLetterOutput> {
  return coverLetterFlow(input);
}

const prompt = ai.definePrompt({
  name: 'coverLetterPrompt',
  input: {schema: CoverLetterInputSchema},
  output: {schema: CoverLetterOutputSchema},
  prompt: `You are an AI assistant specializing in writing cover letters for job seekers in Congo.

  Your task is to create a compelling cover letter based on the job description, the user's skills, and tailored for the Congolese job market.

  Job Description: {{{jobDescription}}}
  User Skills: {{#if userSkills}}{{#each userSkills}} - {{{this}}}{{/each}}{{else}}None{{/if}}
  User Name: {{{userName}}}
  Company Name: {{{companyName}}}

  Write a cover letter that highlights the user's relevant skills and experience, and demonstrates an understanding of the company and the job requirements. Tailor the language and tone to be appropriate for the Congolese context, demonstrating cultural awareness and professionalism.
  The cover letter should be concise, engaging, and error-free.
  It should have a professional tone.

  Output the complete cover letter.`,
});

const coverLetterFlow = ai.defineFlow(
  {
    name: 'coverLetterFlow',
    inputSchema: CoverLetterInputSchema,
    outputSchema: CoverLetterOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

