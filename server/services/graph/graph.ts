import {
  StateGraph,
  START,
  END
} from "@langchain/langgraph";
import { retrieveNode } from "./nodes/retrieve";
import { GraphState } from "./state";
import { agentNode } from "./nodes/agent";
import { toolNode } from "./nodes/tools";
import { generateNode }
from "./nodes/generate";
function shouldContinue(state: any) {

  const last =
    state.messages[
      state.messages.length - 1
    ];

  if (
    last.tool_calls &&
    last.tool_calls.length > 0
  ) {
    return "tools";
  }

  return "generate";
}
const graph = new StateGraph(GraphState)
  .addNode("retrieve", retrieveNode)
  .addNode("agent", agentNode)
  .addNode("tools", toolNode)
  .addNode("generate", generateNode)

  .addEdge(START, "retrieve")

  .addEdge("retrieve", "agent")

  .addConditionalEdges(
    "agent",
    shouldContinue,
    {
      tools: "tools",
      generate: "generate",
    }
  )

  .addEdge("tools", "agent")

  .addEdge("generate", END);

export const app = graph.compile();