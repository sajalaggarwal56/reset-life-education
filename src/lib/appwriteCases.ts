import { Client, TablesDB, ID } from "appwrite";

const endpoint = process.env.NEXT_PUBLIC_APPWRITE_ENDPOINT;
const projectId = process.env.NEXT_PUBLIC_APPWRITE_PROJECT_ID;
const databaseId = process.env.NEXT_PUBLIC_APPWRITE_DATABASE_ID;

if (!endpoint || !projectId || !databaseId) {
  throw new Error(
    "Appwrite endpoint, project ID, or database ID is missing.",
  );
}

const client = new Client()
  .setEndpoint(endpoint)
  .setProject(projectId);

const tablesDB = new TablesDB(client);

const TABLE_ID = "speak_up_cases";

export async function testAppwriteCasesConnection() {
  const result = await tablesDB.listRows({
    databaseId: databaseId!,
    tableId: TABLE_ID,
    queries: [],
    total: false,
  });

  return result;
}

export { tablesDB, ID };