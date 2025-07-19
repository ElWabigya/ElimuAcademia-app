import admin from 'firebase-admin';
import type {Auth} from 'firebase-admin/auth';
import { cookies } from 'next/headers';

const serviceAccount = process.env.FIREBASE_SERVICE_ACCOUNT
  ? JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT)
  : undefined;

if (!admin.apps.length) {
  if (serviceAccount) {
    admin.initializeApp({
      credential: admin.credential.cert(serviceAccount),
    });
  } else {
    // In a production environment, you would want to ensure that the service account
    // is always available. For this prototype, we'll log a warning.
    console.warn("Firebase Admin SDK not initialized. Service account credentials not found.");
  }
}

// Safely get the auth instance
function getAuthInstance(): Auth | null {
    if (admin.apps.length === 0) {
        return null;
    }
    return admin.auth();
}

export const auth = getAuthInstance();

export async function getAuthenticatedUser() {
    if (!auth) {
      // If the admin SDK is not initialized, we cannot verify tokens.
      return null;
    }
    const session = cookies().get('session')?.value;

    if (!session) {
        return null;
    }

    try {
        const decodedIdToken = await auth.verifyIdToken(session);
        const user = await auth.getUser(decodedIdToken.uid);
        return user;
    } catch (error) {
        console.error("Error verifying session cookie:", error);
        return null;
    }
}
