import { createRouteRegistry } from "../../../../route";
import type {
  AgentCore,
  AgentHarness,
  RouteRegistry
} from "../../../../shared/types";
import { createMainAgentCore } from "../core";

export interface MainAgentHarnessOptions {
  core?: AgentCore;
  harnessName?: string;
  routeName?: string;
  routeRegistry?: RouteRegistry;
}

export function createMainAgentHarness(
  options: MainAgentHarnessOptions = {}
): AgentHarness {
  const core = options.core ?? createMainAgentCore();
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
