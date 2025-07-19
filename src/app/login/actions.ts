"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { auth } from "@/lib/firebase-admin";
import { cookies } from "next/headers";
import { getApp } from "firebase/app";

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6, "Password must be at least 6 characters."),
});

type State = {
  error?: string;
  success?: boolean;
};

export async function login(prevState: State, formData: FormData): Promise<State> {
  if (!auth) {
    return { error: "Authentication service is not configured on the server." };
  }

  const validation = loginSchema.safeParse(Object.fromEntries(formData));

  if (!validation.success) {
    return { error: "Invalid email or password format." };
  }

  try {
    // This is a placeholder for a more complete password verification.
    // In a real app, you would verify the password against a hash.
    // Firebase Admin SDK cannot directly sign in with email/password.
    // We get the user and create a custom token.
    const user = await auth.getUserByEmail(validation.data.email);

    // This part is tricky. Server actions can't sign in users on the client.
    // So we create a custom token that the client can use to sign in.
    const customToken = await auth.createCustomToken(user.uid);

    // Set the session cookie
    cookies().set("session", customToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      maxAge: 60 * 60, // 1 hour
      path: "/",
      sameSite: "lax",
    });
    
    revalidatePath("/");
    return { success: true };

  } catch (e: any) {
    console.error("Login error:", e.code);
    switch (e.code) {
      case 'auth/user-not-found':
      case 'auth/wrong-password':
      case 'auth/invalid-credential':
        return { error: "Invalid email or password." };
      default:
        return { error: "An unexpected error occurred. Please try again." };
    }
  }
}
