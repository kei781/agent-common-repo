import { normalizeAgentInput } from "../../../shared/input.js";
import type { AgentInput, AgentOutput } from "../../../shared/types.js";
import { createWorkerAgentHarness } from "../../worker-agent/default-model/harness/defaultHarness.js";

export async function runSubmoduleInProcessEntrypoint(
  input: string | AgentInput
): Promise<AgentOutput> {
  const harness = createWorkerAgentHarness();

  return harness.run(normalizeAgentInput(input));
}
