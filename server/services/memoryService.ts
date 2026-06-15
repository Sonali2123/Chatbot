import {Document} from "@langchain/core/documents";
import {getVectorStore} from "./vectorStore";

export async function saveMemory(
  content: string,
  role: string,
  sessionId: string
) {

  const vectorStore =
    await getVectorStore();

  await vectorStore.addDocuments([
    {
      pageContent: content,
      metadata: {
        role,
        sessionId,
      },
    },
  ]);
}