import dotenv from "dotenv";
dotenv.config();

import { OpenAIEmbeddings } from "@langchain/openai";

async function main() {
  const embeddings = new OpenAIEmbeddings({
    apiKey: process.env.OPENAI_API_KEY,
    model: "text-embedding-3-small",
  });

  console.log("Starting...");

  const vector =
    await embeddings.embedQuery("hello");

  console.log("Success");
  console.log(vector.length);
}

main().catch(console.error);