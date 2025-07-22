"use server";

import { aiMentor, type AiMentorInput } from "@/ai/flows/ai-mentor";
import { z } from "zod";

const mentorSchema = z.object({
  topic: z.string().min(3, "Topic must be at least 3 characters long."),
  schoolLevel: z.string().min(1, "Please select a school level."),
  studentContext: z.string().optional(),
  congoContext: z.string().optional(),
});

type ExplanationState = {
  data?: { explanation: string };
  error?: any;
};

export async function getExplanation(prevState: ExplanationState, formData: FormData): Promise<ExplanationState> {
  const rawFormData = {
    topic: formData.get("topic") as string,
    schoolLevel: formData.get("schoolLevel") as string,
    studentContext: formData.get("studentContext") as string,
    congoContext: formData.get("congoContext") as string,
  };

  const validation = mentorSchema.safeParse(rawFormData);

  if (!validation.success) {
    return {
      error: validation.error.flatten().fieldErrors,
    };
  }

  try {
    const result = await aiMentor(validation.data as AiMentorInput);
    return { data: result };
  } catch (e) {
    console.error(e);
    return {
      error: { _form: ["An unexpected error occurred. Please try again."] },
    };
  }
}
