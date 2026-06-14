import { createMainAgentHarness } from "../core/main-agent/default-model/harness/defaultHarness.js";
import { createRouteRegistry } from "../route/index.js";
import { normalizeAgentInput } from "../shared/input.js";
import type {
  AgentHarness,
  AgentInput,
  AgentOutput,
  RouteRegistry
} from "../shared/types.js";
import { createWorkerAgentHarness } from "../sub_agent/worker-agent/default-model/harness/defaultHarness.js";

export interface AgentApp {
  name: string;
  listRoutes(): string[];
  runMain(input: string | AgentInput): Promise<AgentOutput>;
  runSubAgent(input: string | AgentInput): Promise<AgentOutput>;
}

export interface CreateAppOptions {
  mainHarness?: AgentHarness;
  routeName?: string;
  routeRegistry?: RouteRegistry;
  subAgentHarness?: AgentHarness;
}

export function createApp(options: CreateAppOptions = {}): AgentApp {
  const routeRegistry = options.routeRegistry ?? createRouteRegistry();
  const mainHarness =
    options.mainHarness ??
    createMainAgentHarness({
      routeName: options.routeName,
      routeRegistry
    });
  const subAgentHarness =
    options.subAgentHarness ??
    createWorkerAgentHarness({
      routeName: options.routeName,
      routeRegistry
    });

  return {
    name: "agent-common-app",
    listRoutes: () => routeRegistry.listRoutes(),
    runMain: (input) => mainHarness.run(normalizeAgentInput(input)),
    runSubAgent: (input) => subAgentHarness.run(normalizeAgentInput(input))
  };
}
