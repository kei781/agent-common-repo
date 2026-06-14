export interface AgentStructureNode {
  path: string;
  description: string;
  children?: AgentStructureNode[];
}

export const REQUIRED_STRUCTURE_PATHS = [
  "src",
  "src/app/app.ts",
  "src/entrypoint/{entrypointName}.ts",
  "src/core/{agentName}/{modelName}/core.ts",
  "src/core/{agentName}/{modelName}/harness/{harnessName}.ts",
  "src/sub_agent/{submodule}/src/entrypoint{entrypointName}.ts",
  "src/sub_agent/{agentName}/{modelName}/core.ts",
  "src/sub_agent/{agentName}/{modelName}/harness/{harnessName}.ts",
  "src/shared",
  "src/route"
] as const;

export const AGENT_STRUCTURE: AgentStructureNode = {
  path: "src",
  description: "root",
  children: [
    {
      path: "src/app/app.ts",
      description: "독립된 앱으로 실행될때의 app.ts 선언구조"
    },
    {
      path: "src/entrypoint/{entrypointName}.ts",
      description:
        "외부호출자가 실행하는 파일. 예: mcp, in_process, webhooks"
    },
    {
      path: "src/core/{agentName}/{modelName}/core.ts",
      description:
        "핵심 오케스트레이터, 메인 에이전트, 핵심 피드백 루프 코드"
    },
    {
      path: "src/core/{agentName}/{modelName}/harness/{harnessName}.ts",
      description:
        "같은 목적의 에이전트를 모델/상황별로 제어하기 위한 harness"
    },
    {
      path: "src/sub_agent/{submodule}/src/entrypoint{entrypointName}.ts",
      description:
        "기제작된 agent를 submodule 형태로 넣어 in_process로 빠르게 사용"
    },
    {
      path: "src/sub_agent/{agentName}/{modelName}/core.ts",
      description:
        "한 프로세스 안에서 함께 동작하는 서브 에이전트의 핵심 코드"
    },
    {
      path: "src/sub_agent/{agentName}/{modelName}/harness/{harnessName}.ts",
      description:
        "서브 에이전트를 상황별로 적절히 제어하기 위한 harness"
    },
    {
      path: "src/shared",
      description: "재사용이 가능한 모든 종류의 기타 모듈"
    },
    {
      path: "src/route",
      description:
        "외부 클라우드 및 온프레미스 로컬 특정 모델 호출 엔드포인트/호출 코드"
    }
  ]
};

export function flattenAgentStructure(
  node: AgentStructureNode = AGENT_STRUCTURE
): AgentStructureNode[] {
  return [
    {
      path: node.path,
      description: node.description
    },
    ...(node.children ?? []).flatMap((child) => flattenAgentStructure(child))
  ];
}
