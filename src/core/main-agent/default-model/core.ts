import type { AgentCore, AgentInput, AgentOutput } from "../../../shared/types.js";

export function createMainAgentCore(): AgentCore {
  return {
    agentName: "main-agent",
    modelName: "default-model",
    execute: async (input: AgentInput, runtime): Promise<AgentOutput> => {
      const routed = await runtime.routeRegistry.call(input, runtime.routeName);

      return {
        agentName: "main-agent",
        modelName: "default-model",
        harnessName: runtime.harnessName,
        routeName: routed.routeName,
        response: `main-agent/default-model orchestrated: ${routed.response}`,
        trace: [
          "core:main-agent/default-model",
          `harness:${runtime.harnessName}`,
          `route:${routed.routeName}`
        ]
      };
    }
  };
}
