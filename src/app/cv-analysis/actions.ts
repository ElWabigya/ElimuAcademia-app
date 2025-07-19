"use server";

import { analyzeCv } from "@/ai/flows/cv-analysis";
import { z } from "zod";

const cvSchema = z.object({
  cvDataUri: z.string().startsWith("data:application/pdf;base64,", "Only PDF files are accepted."),
});

export async function getCvFeedback(formData: FormData) {
  const rawFormData = {
    cvDataUri: formData.get("cvDataUri") as string,
  };

  const validation = cvSchema.safeParse(rawFormData);

  if (!validation.success) {
    const fieldErrors = validation.error.flatten().fieldErrors;
    const formError = fieldErrors.cvDataUri ? fieldErrors.cvDataUri[0] : "Invalid data provided.";
    return {
      error: { _form: [formError] },
    };
  }

  try {
    const result = await analyzeCv({ cvDataUri: validation.data.cvDataUri });
    return { data: result };
  } catch (e) {
    console.error(e);
    return {
      error: { _form: ["An unexpected error occurred during analysis. Please try again."] },
    };
  }
}
