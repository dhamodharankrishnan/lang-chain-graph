import "./env.ts";
import { awaitAllCallbacks } from "@langchain/core/callbacks/promises";
import { HumanMessage } from "@langchain/core/messages";
import { StateGraph, START, END } from "@langchain/langgraph";
import { MessagesState } from "./message-state.ts";
import { llmCall } from "./model-node.ts";
import { toolNode } from "./tool-node.ts";
import { shouldContinue } from "./end-logic.ts";

export const agent = new StateGraph(MessagesState)
  .addNode("llmCall", llmCall)
  .addNode("toolNode", toolNode)
  .addEdge(START, "llmCall")
  .addConditionalEdges("llmCall", shouldContinue, ["toolNode", END])
  .addEdge("toolNode", "llmCall")
  .compile();

const prompts = ["Add 3 and 4.", "2 * (8 + 9)", "What is square of 10 divided by 2?"];

if (import.meta.main) {
  try {
    for (const prompt of prompts) {
      console.log(`\n=== Prompt: ${prompt} ===`);
      const result = await agent.invoke(
        {
          messages: [new HumanMessage(prompt)],
        },
        {
          runName: "trace-lang-graph",
        }
      );

      for (const message of result.messages) {
        const content =
          typeof message.content === "string"
            ? message.content
            : JSON.stringify(message.content);
        console.log(`[${message.type}]: ${content}`);
      }
      console.log(`LLM calls: ${result.llmCalls}`);
    }
  } finally {
    await awaitAllCallbacks();
  }
}