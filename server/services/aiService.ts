

// import { ChatOpenAI, OpenAIEmbeddings, tools } from "@langchain/openai";
// import { systemPrompt } from "../prompts/systemPrompt";
// import { retrieveMemories } from "./retriever";
// import { internetSearch } from "./tools";

// const llm = new ChatOpenAI({
//   apiKey: process.env.OPENAI_API_KEY,
//   model: "gpt-4o-mini",
// });

// const client = llm.bindTools([
//   internetSearch,

// ]);

// export async function getAIResponse(
//   history: any[],
//   question: string,
//   sessionId: string
// ): Promise<string> {
//   const memories = await retrieveMemories(question);
//   const message = [
//     {
//       role: "system",
//       content: `${systemPrompt}
//       Relevant Memories: ${memories}`,
//     },
//     ...history,
//     {
//       role: "user",
//       content: question
//     }
//   ];
//   const response = await client.invoke(message);
//   if (response.tool_calls?.length) {
//     const toolMessages = [];
//     for (const call of response.tool_calls) {
//       if (call.name === "internet_search") {
//         const args = call.args as {
//           query: string;
//           maxResults?: number;
//           topic?: "general" | "news" | "finance";
//           includeRawContent?: boolean;
//         };

//         const res = await internetSearch.invoke(args);

//         toolMessages.push({
//           role: "tool",
//           tool_call_id: call.id,
//           content: JSON.stringify(res),
//         });
//       }
//     }
//     const finalResponse = await llm.invoke([
//       ...message,
//       response,
//       ...toolMessages
//     ]);
//     // console.log("Final Response with Tool Calls:");
//     // console.log(finalResponse);
//     return finalResponse.content.toString();
//   }

//   // console.log("Raw Response:");
//   // console.log(response);

//   const content = response.content;

//   if (typeof content === "string") {
//     return content;
//   }

//   if (Array.isArray(content)) {
//     return content
//       .map((item: any) => {
//         if (typeof item === "string") {
//           return item;
//         }

//         if (item?.text) {
//           return item.text;
//         }

//         return "";
//       })
//       .join("");
//   }

//   return "No response generated.";
// }

import { app } from "./graph/graph";
import {
  HumanMessage,
  AIMessage
} from "@langchain/core/messages";

export async function getAIResponse(
  history:any[],
  question:string,
  sessionId: string
){

  const messages = history.map(msg => {

    if(msg.role === "user"){
      return new HumanMessage(msg.content);
    }

    return new AIMessage(msg.content);
  });

  messages.push(
    new HumanMessage(question)
  );

  const result = await app.invoke({
    messages
  });

  const final =
    result.messages[
      result.messages.length - 1
    ];

  return final.content;
}