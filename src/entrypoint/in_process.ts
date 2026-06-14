import { createApp } from "../app/app";
import type { AgentInput, AgentOutput } from "../shared/types";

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

if (require.main === module) {
  void main().catch((error: unknown) => {
    console.error(error);
    process.exitCode = 1;
  });
}
