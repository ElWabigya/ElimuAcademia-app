"use server";

import { generateCoverLetter, type CoverLetterInput } from "@/ai/flows/cover-letter-generation";
import { z } from "zod";

const letterSchema = z.object({
  jobDescription: z.string().min(20, "Job description must be at least 20 characters."),
  userSkills: z.string().min(3, "Please list at least one skill."),
  userName: z.string().min(2, "Please enter a valid name."),
  companyName: z.string().min(2, "Please enter a valid company name."),
});

type State = {
  data?: { coverLetter: string };
  error?: any;
};

export async function createCoverLetter(prevState: State, formData: FormData): Promise<State> {
  const rawFormData = {
    jobDescription: formData.get("jobDescription") as string,
    userSkills: formData.get("userSkills") as string,
    userName: formData.get("userName") as string,
    companyName: formData.get("companyName") as string,
  };

  const validation = letterSchema.safeParse(rawFormData);

  if (!validation.success) {
    return {
      error: validation.error.flatten().fieldErrors,
    };
  }

  const skillsArray = validation.data.userSkills.split(",").map(skill => skill.trim()).filter(skill => skill.length > 0);

  const input: CoverLetterInput = {
    ...validation.data,
    userSkills: skillsArray,
  };

  try {
    const result = await generateCoverLetter(input);
    return { data: result };
  } catch (e) {
    console.error(e);
    return {
      error: { _form: ["An unexpected error occurred while generating the letter. Please try again."] },
    };
  }
}