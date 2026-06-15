import { ChromaClient } from "chromadb";

async function main() {
  const client = new ChromaClient({
    path: "http://localhost:8000",
  });

  const collection =
    await client.getCollection({
      name: "chatbot_memory",
    });

  const count =
    await collection.count();

  console.log("Documents:", count);
}

main();