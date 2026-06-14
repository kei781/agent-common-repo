export interface AgentInput {
  prompt: string;
  context?: Record<string, unknown>;
}

export interface AgentOutput {
  agentName: string;
  modelName: string;
  harnessName: string;
  routeName: string;
  response: string;
  trace: string[];
}

export interface AgentRuntime {
  harnessName: string;
  routeRegistry: RouteRegistry;
  routeName?: string;
}

export interface AgentCore {
  agentName: string;
  modelName: string;
  execute(input: AgentInput, runtime: AgentRuntime): Promise<AgentOutput>;
}

export interface AgentHarness {
  harnessName: string;
  run(input: AgentInput): Promise<AgentOutput>;
}

export type RouteLocation = "cloud" | "on-premise" | "local";

export interface ModelRoute {
  name: string;
  location: RouteLocation;
  invoke(input: AgentInput): Promise<string>;
}

export interface RouteCallResult {
  routeName: string;
  response: string;
}

export interface RouteRegistry {
  listRoutes(): string[];
  resolve(routeName?: string): ModelRoute;
  call(input: AgentInput, routeName?: string): Promise<RouteCallResult>;
}

export type EntrypointTarget = "main" | "sub_agent";
