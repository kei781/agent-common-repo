import { createRouteRegistry } from "../../../../route/index.js";
import type {
  AgentCore,
  AgentHarness,
  RouteRegistry
} from "../../../../shared/types.js";
import { createWorkerAgentCore } from "../core.js";

export interface WorkerAgentHarnessOptions {
  core?: AgentCore;
  harnessName?: string;
  routeName?: string;
  routeRegistry?: RouteRegistry;
}

export function createWorkerAgentHarness(
  options: WorkerAgentHarnessOptions = {}
): AgentHarness {
  const core = options.core ?? createWorkerAgentCore();
  const harnessName = options.harnessName ?? "default-harness";
  const routeRegistry = options.routeRegistry ?? createRouteRegistry();

  return {
    harnessName,
    run: (input) =>
      core.execute(input, {
        harnessName,
        routeName: options.routeName,
        routeRegistry
      })
  };
}
