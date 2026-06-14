import { createApp } from "../app/app.js";
import type { AgentOutput } from "../shared/types.js";

export interface McpEntrypointRequest {
  params?: {
    prompt?: string;
    context?: Record<string, unknown>;
  };
}

export interface McpEntrypointResponse {
  content: Array<{
    type: "text";
    text: string;
  }>;
  metadata: AgentOutput;
}

export async function runMcpEntrypoint(
  request: McpEntrypointRequest
): Promise<McpEntrypointResponse> {
  const result = await createApp().runMain({
    prompt: request.params?.prompt ?? "",
    context: request.params?.context
  });

  return {
    content: [
      {
        type: "text",
        text: result.response
      }
    ],
    metadata: result
  };
}
