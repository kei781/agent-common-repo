import type {
  AgentInput,
  ModelRoute,
  RouteCallResult,
  RouteRegistry
} from "../shared/types.js";

const DEFAULT_ROUTE_NAME = "local-model";

export function createDefaultModelRoutes(): ModelRoute[] {
  return [
    {
      name: "cloud-model",
      location: "cloud",
      invoke: async (input: AgentInput) =>
        `cloud-model response for prompt: ${input.prompt}`
    },
    {
      name: DEFAULT_ROUTE_NAME,
      location: "local",
      invoke: async (input: AgentInput) =>
        `local-model response for prompt: ${input.prompt}`
    },
    {
      name: "on-premise-model",
      location: "on-premise",
      invoke: async (input: AgentInput) =>
        `on-premise-model response for prompt: ${input.prompt}`
    }
  ];
}

export function createRouteRegistry(
  routes: ModelRoute[] = createDefaultModelRoutes(),
  defaultRouteName = DEFAULT_ROUTE_NAME
): RouteRegistry {
  const routeTable = new Map(routes.map((route) => [route.name, route]));

  if (!routeTable.has(defaultRouteName)) {
    throw new Error(`Default route "${defaultRouteName}" is not registered.`);
  }

  const resolve = (routeName = defaultRouteName): ModelRoute => {
    const route = routeTable.get(routeName);

    if (!route) {
      throw new Error(`Route "${routeName}" is not registered.`);
    }

    return route;
  };

  const call = async (
    input: AgentInput,
    routeName?: string
  ): Promise<RouteCallResult> => {
    const route = resolve(routeName);

    return {
      routeName: route.name,
      response: await route.invoke(input)
    };
  };

  return {
    listRoutes: () => Array.from(routeTable.keys()),
    resolve,
    call
  };
}
