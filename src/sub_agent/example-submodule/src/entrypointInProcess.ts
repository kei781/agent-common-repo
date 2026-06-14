import { normalizeAgentInput } from "../../../shared/input";
import type { AgentInput, AgentOutput } from "../../../shared/types";
import { createWorkerAgentHarness } from "../../worker-agent/default-model/harness/defaultHarness";

export async function runSubmoduleInProcessEntrypoint(
  input: string | AgentInput
): Promise<AgentOutput> {
  const harness = createWorkerAgentHarness();

  return harness.run(normalizeAgentInput(input));
}
