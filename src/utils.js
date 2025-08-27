import { signInAnonymously } from 'firebase/auth';

// Helper function to sign in anonymously and get user ID
export async function getUserId(auth) {
  try {
    await signInAnonymously(auth);
  } catch (error) {
    console.error("Authentication error:", error);
  }
}

export const isMyMessage = (messageUserId, userId) => messageUserId === userId;
