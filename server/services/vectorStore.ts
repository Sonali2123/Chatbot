import {Chroma} from "@langchain/community/vectorstores/chroma";
import {embeddings} from "./embeddingService";
let vectorStore: Chroma;

export async function initVectorStore() {

  vectorStore =
    await Chroma.fromExistingCollection(
      embeddings,
      {
        collectionName:
          "chatbot_memory",
        url:
          "http://localhost:8000",
      }
    );
}

export function getVectorStore() {

  if (!vectorStore) {
    throw new Error(
      "Vector Store not initialized"
    );
  }

  return vectorStore;
}