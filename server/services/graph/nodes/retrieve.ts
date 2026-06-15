import { retrieveMemories } from "../../retriever";

export async function retrieveNode(state:any) {

  const lastMessage =
    state.messages[state.messages.length - 1];

  const memories =
    await retrieveMemories(
      lastMessage.content
    );

  return {
    memories
  };
}