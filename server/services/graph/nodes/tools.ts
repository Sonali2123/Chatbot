import { ToolNode } from "@langchain/langgraph/prebuilt";
import { internetSearch } from "../../tools";
import { calculator } from "../../extention";

export const toolNode =
  new ToolNode([
    internetSearch,
    ...calculator,
  ]);