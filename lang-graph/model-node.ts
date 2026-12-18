import { SystemMessage } from "@langchain/core/messages";
import { type GraphNode } from "@langchain/langgraph";
import { MessagesState } from "./message-state.ts";
import { modelWithTools } from "./agent.ts";

export const llmCall: GraphNode<typeof MessagesState> = async (state) => {
  const response = await modelWithTools.invoke([
    new SystemMessage(
      "You are a helpful assistant tasked with performing arithmetic on a set of inputs."
    ),
    ...state.messages,
  ]);
  return {
    messages: [response],
    llmCalls: 1,
  };
};