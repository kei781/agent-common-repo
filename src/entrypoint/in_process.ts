import { resolve } from "node:path";
import { fileURLToPath } from "node:url";

import { createApp } from "../app/app.js";
import type { AgentInput, AgentOutput } from "../shared/types.js";

export async function runInProcessEntrypoint(
  input: string | AgentInput
): Promise<AgentOutput> {
  return createApp().runMain(input);
}

async function main(): Promise<void> {
  const prompt = process.argv.slice(2).join(" ") || "hello agent";
  const result = await runInProcessEntrypoint(prompt);

  console.log(JSON.stringify(result, null, 2));
}

function isDirectExecution(metaUrl: string): boolean {
  return (
    process.argv[1] !== undefined &&
    resolve(process.argv[1]) === fileURLToPath(metaUrl)
  );
}

if (isDirectExecution(import.meta.url)) {
  void main().catch((error: unknown) => {
    console.error(error);
    process.exitCode = 1;
  });
}
