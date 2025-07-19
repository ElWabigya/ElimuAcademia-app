"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { auth } from "@/lib/firebase-admin";

const signupSchema = z.object({
  fullName: z.string().min(2, "Name is too short."),
  email: z.string().email(),
  password: z.string().min(6, "Password must be at least 6 characters."),
});

type State = {
  error?: string;
  success?: boolean;
};

export async function signup(prevState: State, formData: FormData): Promise<State> {
  if (!auth) {
    return { error: "Authentication service is not configured on the server." };
  }

  const validation = signupSchema.safeParse(Object.fromEntries(formData));

  if (!validation.success) {
    return { error: "Invalid data provided. Please check the form." };
  }

  try {
    const user = await auth.createUser({
      email: validation.data.email,
      password: validation.data.password,
      displayName: validation.data.fullName,
    });

    // We can't sign the user in from the server directly without more complex
    // session management. The user will have to log in after signing up.
    // For a better UX, this would be handled client-side.

  } catch (e: any) {
    if (e.code === 'auth/email-already-exists') {
        return { error: "An account with this email already exists." };
    }
    return { error: "An unexpected error occurred. Please try again." };
  }

  // On success, revalidate the path to the login page
  revalidatePath("/login");
  return { success: true };
}
