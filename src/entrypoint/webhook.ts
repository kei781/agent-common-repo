import { createApp } from "../app/app.js";
import type { EntrypointTarget } from "../shared/types.js";

export interface WebhookEntrypointRequest {
  body?: string | Record<string, unknown>;
}

export interface WebhookEntrypointResponse {
  statusCode: number;
  headers: Record<string, string>;
  body: string;
}

interface WebhookPayload {
  prompt: string;
  context?: Record<string, unknown>;
  target?: EntrypointTarget;
}

function parseWebhookPayload(body: WebhookEntrypointRequest["body"]): WebhookPayload {
  const value =
    typeof body === "string" ? (JSON.parse(body) as Record<string, unknown>) : body;

  if (!value || typeof value.prompt !== "string") {
    throw new Error("Webhook body must include a string prompt.");
  }

  return {
    prompt: value.prompt,
    context:
      typeof value.context === "object" && value.context !== null
        ? (value.context as Record<string, unknown>)
        : undefined,
    target: value.target === "sub_agent" ? "sub_agent" : "main"
  };
}

export async function runWebhookEntrypoint(
  request: WebhookEntrypointRequest
): Promise<WebhookEntrypointResponse> {
  try {
    const payload = parseWebhookPayload(request.body);
    const app = createApp();
    const result =
      payload.target === "sub_agent"
        ? await app.runSubAgent(payload)
        : await app.runMain(payload);

    return {
      statusCode: 200,
      headers: {
        "content-type": "application/json; charset=utf-8"
      },
      body: JSON.stringify(result)
    };
  } catch (error) {
    return {
      statusCode: 400,
      headers: {
        "content-type": "application/json; charset=utf-8"
      },
      body: JSON.stringify({
        error: error instanceof Error ? error.message : "Unknown webhook error."
      })
    };
  }
}
