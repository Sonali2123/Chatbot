import { ChatOpenAI } from "@langchain/openai";
import { internetSearch } from "../../tools";
import { calculator } from "../../extention";
import { SystemMessage } from "@langchain/core/messages";

const llm = new ChatOpenAI({
  model: "gpt-4o-mini",
  apiKey: process.env.OPENAI_API_KEY
});

export const model =
  llm.bindTools([
    internetSearch,
    ...calculator
  ]);

export async function agentNode(state:any) {

  const response =
    await model.invoke([
      new SystemMessage(
    `Context:
     ${state.memories}`
  ),
  ...state.messages
    ]);

    console.log("TOOL CALLS:");
  console.log(response.tool_calls);

  return {
    messages: [response]
  };
}