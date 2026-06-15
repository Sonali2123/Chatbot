
import { ChatOpenAI }
from "@langchain/openai";

const llm = new ChatOpenAI({
  model: "gpt-4o-mini",
  apiKey: process.env.OPENAI_API_KEY
});

export async function generateNode(
  state:any
){

  const final =
    await llm.invoke([
      {
        role:"system",
        content:"Generate final answer"
      },
      ...state.messages
    ]);

  return {
    messages:[final]
  };
}