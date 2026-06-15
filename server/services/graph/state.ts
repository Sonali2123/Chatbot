import { Annotation } from "@langchain/langgraph";

export const GraphState = Annotation.Root({
  messages: Annotation<any[]>({
    reducer: (x, y) => x.concat(y),
    default: () => [],
  }),

  memories: Annotation<string>({
    reducer: (_, y) => y,
    default: () => "",
  }),

  toolResult: Annotation<any>({
    reducer: (_, y) => y,
    default: () => null,
  }),
});