"use server";

import { analyzeCv } from "@/ai/flows/cv-analysis";
import { z } from "zod";

const cvSchema = z.object({
  cvDataUri: z.string().startsWith("data:application/pdf;base64,", "Only PDF files are accepted."),
  sector: z.string().min(1, "Please select a sector."),
});

type State = {
  data?: { feedback: string };
  error?: any;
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
  
  const rawFormData = {
    cvDataUri,
    sector: formData.get("sector") as string,
  };

  const validation = cvSchema.safeParse(rawFormData);

  if (!validation.success) {
    const formErrors = validation.error.flatten().fieldErrors;
    return {
      error: formErrors,
    };
  }

  try {
    const result = await analyzeCv({ cvDataUri: validation.data.cvDataUri, sector: validation.data.sector });
    return { data: result };
  } catch (e) {
    console.error(e);
    return {
      error: { _form: ["An unexpected error occurred during analysis. Please try again."] },
    };
  }
}
