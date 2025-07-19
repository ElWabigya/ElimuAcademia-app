"use server";

import { analyzeCv } from "@/ai/flows/cv-analysis";
import { z } from "zod";

const cvSchema = z.object({
  cvDataUri: z.string().startsWith("data:application/pdf;base64,", "Only PDF files are accepted."),
});

type State = {
  data?: { feedback: string };
  error?: { _form?: string[] };
};

export async function getCvFeedback(prevState: State, formData: FormData): Promise<State> {
  const file = formData.get("cv") as File;
  if (!file || file.size === 0) {
    return { error: { _form: ["Please select a CV to upload."] } };
  }
  if (file.type !== "application/pdf") {
    return { error: { _form: ["Only PDF files are accepted."] } };
  }

  // Convert file to data URI
  const buffer = await file.arrayBuffer();
  const cvDataUri = `data:application/pdf;base64,${Buffer.from(buffer).toString('base64')}`;
  
  const validation = cvSchema.safeParse({ cvDataUri });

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
