import admin from 'firebase-admin';
import { cookies } from 'next/headers';

const serviceAccount = process.env.FIREBASE_SERVICE_ACCOUNT
  ? JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT)
  : undefined;

if (!admin.apps.length) {
  admin.initializeApp({
    credential: admin.credential.cert(serviceAccount),
  });
}

export const auth = admin.auth();

export async function getAuthenticatedUser() {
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
