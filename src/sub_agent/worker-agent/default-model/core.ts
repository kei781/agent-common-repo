import type { AgentCore, AgentInput, AgentOutput } from "../../../shared/types.js";

export function createWorkerAgentCore(): AgentCore {
  return {
    agentName: "worker-agent",
    modelName: "default-model",
    execute: async (input: AgentInput, runtime): Promise<AgentOutput> => {
      const routed = await runtime.routeRegistry.call(input, runtime.routeName);

      return {
        agentName: "worker-agent",
        modelName: "default-model",
        harnessName: runtime.harnessName,
        routeName: routed.routeName,
        response: `worker-agent/default-model handled: ${routed.response}`,
        trace: [
          "sub_agent:worker-agent/default-model",
          `harness:${runtime.harnessName}`,
          `route:${routed.routeName}`
        ]
      };
    }
  };
}
