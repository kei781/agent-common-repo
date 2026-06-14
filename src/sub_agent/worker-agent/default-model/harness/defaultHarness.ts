import { createRouteRegistry } from "../../../../route";
import type {
  AgentCore,
  AgentHarness,
  RouteRegistry
} from "../../../../shared/types";
import { createWorkerAgentCore } from "../core";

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
