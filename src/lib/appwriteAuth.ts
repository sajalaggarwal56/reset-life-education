import { Account, Client } from "appwrite";

const endpoint = process.env.NEXT_PUBLIC_APPWRITE_ENDPOINT;
const projectId = process.env.NEXT_PUBLIC_APPWRITE_PROJECT_ID;

if (!endpoint || !projectId) {
  throw new Error(
    "Appwrite authentication configuration is missing.",
  );
}

export const authClient = new Client()
  .setEndpoint(endpoint)
  .setProject(projectId);

export const account = new Account(authClient);