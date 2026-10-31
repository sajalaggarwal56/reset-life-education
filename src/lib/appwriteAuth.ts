import { Account, Client, ID, Models } from "appwrite";

const endpoint = process.env.NEXT_PUBLIC_APPWRITE_ENDPOINT;
const projectId = process.env.NEXT_PUBLIC_APPWRITE_PROJECT_ID;

if (!endpoint || !projectId) {
  throw new Error("Appwrite authentication configuration is missing.");
}

export const authClient = new Client()
  .setEndpoint(endpoint)
  .setProject(projectId);

export const account = new Account(authClient);

/**
 * Gets the current logged-in user or anonymous session user.
 * Returns null if no active session exists.
 */
export async function getCurrentUser(): Promise<Models.User<Models.Preferences> | null> {
  try {
    return await account.get();
  } catch {
    return null;
  }
}

/**
 * Ensures an active session exists. If the user is unauthenticated,
 * automatically generates an anonymous session so their actions (journal, check-in, SLR)
 * persist across reloads without throwing 401 Unauthorized errors.
 */
export async function getOrCreateSessionUser(): Promise<Models.User<Models.Preferences>> {
  try {
    const user = await account.get();
    return user;
  } catch {
    // No active session — create an anonymous session
    await account.createAnonymousSession();
    return await account.get();
  }
}

/**
 * Logs out the current session cleanly.
 */
export async function logoutUser(): Promise<void> {
  try {
    await account.deleteSession("current");
  } catch (error) {
    console.error("Failed to delete session:", error);
  }
}