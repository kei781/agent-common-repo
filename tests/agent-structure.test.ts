import { describe, expect, it } from "vitest";
import { createApp } from "../src/app/app.js";
import { runInProcessEntrypoint } from "../src/entrypoint/in_process.js";
import { runMcpEntrypoint } from "../src/entrypoint/mcp.js";
import { runWebhookEntrypoint } from "../src/entrypoint/webhook.js";
import {
  REQUIRED_STRUCTURE_PATHS,
  flattenAgentStructure
} from "../src/shared/layout.js";
import { runSubmoduleInProcessEntrypoint } from "../src/sub_agent/example-submodule/src/entrypointInProcess.js";

describe("agent common TypeScript structure", () => {
  it("documents every required source boundary with a description", () => {
    const flattened = flattenAgentStructure();
    const paths = flattened.map((node) => node.path);

    expect(paths).toEqual(expect.arrayContaining(REQUIRED_STRUCTURE_PATHS));
    expect(flattened.every((node) => node.description.trim().length > 0)).toBe(
      true
    );
  });

  it("creates a runnable app from core agents, sub agents, and route registry", async () => {
    const app = createApp();

    expect(app.name).toBe("agent-common-app");
    expect(app.listRoutes()).toEqual([
      "cloud-model",
      "local-model",
      "on-premise-model"
    ]);

    const mainResult = await app.runMain({ prompt: "ping" });
    expect(mainResult).toMatchObject({
      agentName: "main-agent",
      modelName: "default-model",
      harnessName: "default-harness",
      routeName: "local-model"
    });
    expect(mainResult.response).toContain("ping");

    const subAgentResult = await app.runSubAgent({ prompt: "handoff" });
    expect(subAgentResult).toMatchObject({
      agentName: "worker-agent",
      modelName: "default-model",
      harnessName: "default-harness",
      routeName: "local-model"
    });
  });

  it("adapts external callers through in-process, mcp, webhook, and submodule entrypoints", async () => {
    const direct = await runInProcessEntrypoint("direct ping");
    expect(direct.response).toContain("direct ping");

    const mcp = await runMcpEntrypoint({
      params: {
        prompt: "mcp ping"
      }
    });
    expect(mcp.content[0]).toMatchObject({
      type: "text"
    });
    expect(mcp.content[0].text).toContain("mcp ping");
    expect(mcp.metadata.agentName).toBe("main-agent");

    const webhook = await runWebhookEntrypoint({
      body: JSON.stringify({
        prompt: "hook ping",
        target: "sub_agent"
      })
    });
    expect(webhook.statusCode).toBe(200);
    expect(JSON.parse(webhook.body)).toMatchObject({
      agentName: "worker-agent",
      response: expect.stringContaining("hook ping")
    });

    const submodule = await runSubmoduleInProcessEntrypoint("embedded ping");
    expect(submodule).toMatchObject({
      agentName: "worker-agent",
      response: expect.stringContaining("embedded ping")
    });
  });
});
