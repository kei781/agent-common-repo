import type { AgentInput } from "./types.js";

export function normalizeAgentInput(input: string | AgentInput): AgentInput {
  const normalized =
    typeof input === "string"
      ? {
          prompt: input
        }
      : input;

  const prompt = normalized.prompt.trim();

  if (prompt.length === 0) {
    throw new Error("Agent input prompt must not be empty.");
  }

  return {
    ...normalized,
    prompt
  };
}
